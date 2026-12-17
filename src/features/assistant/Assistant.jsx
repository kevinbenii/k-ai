import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "@/components/ui/Icon";
import ContourOrb from "@/components/art/ContourOrb";
import LensPicker from "@/features/ask/LensPicker";
import { briefPath } from "@/features/ask/AskBox";
import { Monogram } from "@/features/catalog/ToolCard";
import { PRICING } from "@/data/catalog";
import { MAX_QUERY } from "@/lib/search";
import { askClaude } from "@/lib/ai";
import { useKeyState } from "@/lib/keyContext";
import { NAME, STARTERS, greeting, reply, spoken, loadChat, saveChat, clearChat, replay } from "@/features/assistant/nyansa";
import { useListen, useSpeak } from "@/features/assistant/useVoice";

const VOICE_KEY = "kai-nyansa-voice";
const loadVoiceOn = () => { try { return window.sessionStorage.getItem(VOICE_KEY) === "on"; } catch { return false; } };
const saveVoiceOn = (on) => { try { window.sessionStorage.setItem(VOICE_KEY, on ? "on" : "off"); } catch { /* ignore */ } };

// Each new turn gets an id so streamed previews and the final answer land on the right message
let turnSeq = 0;
const nextId = () => `t${++turnSeq}`;

// "text [1] more" -> text with numbered chips that point at the sources below
const Grounded = ({ text, sources }) => String(text).split(/\s*\[(\d+)\]/).map((part, i) => {
    if (i % 2 === 0) return <span key={i}>{part}</span>;
    const tool = sources[Number(part) - 1];
    return tool
        ? <Link key={i} to={`/tool/${tool.id}`} className="kai-cite" aria-label={`Source ${part}: ${tool.name}`}>{part}</Link>
        : null;
});

const Answer = ({ turn, onAsk }) => {
    const { answer, claude, status } = turn;
    const brief = answer.brief;
    const preview = !claude && status === "thinking" ? turn.preview : "";
    const text = claude ? claude.bottomLine.text : answer.text;
    return (
        <div className="kai-msg kai-msg--ai">
            <span className="kai-msg__who" aria-hidden="true"><span className="kai-msg__dot" /></span>
            <div className="kai-msg__body">
                <p className="kai-msg__name">{NAME}{claude && <span className="kai-chip kai-chip--claude">Written by Claude</span>}</p>
                {status === "thinking" && <p className="kai-thinking" role="status"><span className="kai-pulse" aria-hidden="true" /> {preview ? "Claude is writing…" : "Asking Claude. Here is my local answer meanwhile."}</p>}
                {turn.claudeError && <p className="kai-note" role="status">{turn.claudeError}</p>}
                {preview
                    ? <p className="kai-msg__text kai-msg__text--live">{preview}</p>
                    : <p className="kai-msg__text">{brief ? <Grounded text={text} sources={brief.sources} /> : text}</p>}
                {brief && (
                    <ol className="kai-msg__tools" aria-label="Shortlist">
                        {brief.results.slice(0, 4).map((r, i) => (
                            <li key={r.tool.id}>
                                <span className="kai-msg__n">{i + 1}</span>
                                <Monogram tool={r.tool} small />
                                <Link to={`/tool/${r.tool.id}`}>{r.tool.name}</Link>
                                <span className={`kai-price kai-price--${r.tool.pricing}`}>{PRICING[r.tool.pricing]}</span>
                                <a href={r.tool.url} target="_blank" rel="noopener noreferrer" className="kai-msg__out" aria-label={`${r.tool.name} official site (opens in a new tab)`}><Icon name="external" /></a>
                            </li>
                        ))}
                    </ol>
                )}
                {answer.nudge && <p className="kai-msg__nudge">{answer.nudge}</p>}
                <div className="kai-msg__actions">
                    {answer.suggestions.map((s) => (
                        <button key={s} type="button" className="kai-quick__item" onClick={() => onAsk(s)}>{s}</button>
                    ))}
                    {brief && <Link className="kai-msg__brief" to={briefPath(turn.q, turn.lens)}>Open the full brief <Icon name="arrow" /></Link>}
                </div>
            </div>
        </div>
    );
};

const Assistant = () => {
    const { apiKey, claudeOn } = useKeyState();
    const initial = useMemo(() => replay(loadChat()), []);
    const [turns, setTurns] = useState(initial.turns);
    const [lens, setLens] = useState(initial.lens);
    const [text, setText] = useState("");
    const [voiceOn, setVoiceOn] = useState(loadVoiceOn);
    const previous = useRef(initial.previous);
    const requested = useRef(new Set());
    const endRef = useRef(null);
    const inputRef = useRef(null);
    const hello = useMemo(() => greeting(), []);
    const { speak, cancel, supported: canSpeak, speaking } = useSpeak();

    const send = useCallback((raw) => {
        const q = String(raw || "").trim().slice(0, MAX_QUERY);
        if (!q) return;
        const r = reply(q, { lens, previous: previous.current });
        setLens(r.lens);
        if (r.clear) {
            previous.current = null;
            clearChat();
            setTurns([{ q, lens: r.lens, answer: r, status: "done", local: true }]);
        } else {
            if (r.brief) previous.current = r.brief;
            const useClaude = Boolean(apiKey) && claudeOn && Boolean(r.brief);
            setTurns((current) => [...current, { id: nextId(), q, lens: r.lens, answer: r, claude: null, status: useClaude ? "thinking" : "done" }].slice(-24));
        }
        setText("");
        if (voiceOn) speak(spoken(r));
    }, [lens, apiKey, claudeOn, voiceOn, speak]);

    const { supported: canListen, listening, interim, start, stop } = useListen({ onFinal: send });

    // Keep the questions in session storage (not the cleared marker)
    useEffect(() => { saveChat(turns.filter((t) => !t.local)); }, [turns]);

    // Claude rewrites a grounded answer when the visitor has added a key
    useEffect(() => {
        turns.forEach((turn, i) => {
            if (turn.status !== "thinking" || requested.current.has(turn.id)) return;
            requested.current.add(turn.id);
            const earlier = i > 0 ? turns[i - 1].q : "";
            const update = (patch) => setTurns((current) => current.map((t) => (t.id === turn.id ? { ...t, ...patch } : t)));
            // Stream the bottom line as it is written; the checked answer replaces it at the end
            askClaude({ brief: turn.answer.brief, earlier, apiKey, onPreview: (preview) => update({ preview }) }).then(({ answer, error }) => {
                update({ claude: answer || null, claudeError: error || "", status: "done", preview: "" });
            });
        });
    }, [turns, apiKey]);

    useEffect(() => {
        if (turns.length && endRef.current && endRef.current.scrollIntoView) endRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }, [turns.length]);

    // Ctrl/Cmd + K focuses the input from anywhere on the page
    useEffect(() => {
        const onKey = (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                inputRef.current?.focus();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    const toggleVoice = () => {
        const next = !voiceOn;
        setVoiceOn(next);
        saveVoiceOn(next);
        if (!next) cancel();
    };

    // One click to forget the thread (typing "start over" still works too)
    const newChat = () => {
        previous.current = null;
        clearChat();
        cancel();
        setTurns([]);
        setText("");
        inputRef.current?.focus();
    };

    const submit = (event) => {
        event.preventDefault();
        send(text);
    };

    return (
        <div className={`kai-assistant${listening ? " is-listening" : ""}${speaking ? " is-speaking" : ""}`}>
            <div className="kai-assistant__stage" aria-hidden="true">
                <ContourOrb className="kai-assistant__orb" rings={52} seed={1.7} />
            </div>
            <header className="kai-assistant__head">
                <p className="kai-eyebrow">Assistant</p>
                <h1 className="kai-h1">{NAME}</h1>
                <p className="kai-assistant__status" role="status">
                    {listening ? "Listening…" : speaking ? "Speaking…" : apiKey && claudeOn ? "Ready · Claude on" : "Ready · local mode"}
                </p>
            </header>

            <div className="kai-chat" aria-live="polite">
                <div className="kai-msg kai-msg--ai">
                    <span className="kai-msg__who" aria-hidden="true"><span className="kai-msg__dot" /></span>
                    <div className="kai-msg__body">
                        <p className="kai-msg__name">{NAME}</p>
                        <p className="kai-msg__text">{hello}</p>
                        {turns.length === 0 && (
                            <div className="kai-msg__actions">
                                {STARTERS.map((s) => <button key={s} type="button" className="kai-quick__item" onClick={() => send(s)}>{s}</button>)}
                            </div>
                        )}
                    </div>
                </div>
                {turns.map((turn, i) => (
                    <div key={i} className="kai-turn">
                        <div className="kai-msg kai-msg--you"><p>{turn.q}</p></div>
                        <Answer turn={turn} onAsk={send} />
                    </div>
                ))}
                <div ref={endRef} />
            </div>

            <form className="kai-console" onSubmit={submit} role="search">
                <label htmlFor="nyansa-input" className="kb-sr">Message {NAME}</label>
                <input id="nyansa-input" ref={inputRef} value={listening ? interim : text} maxLength={MAX_QUERY} autoComplete="off"
                    placeholder={listening ? "Listening…" : `Message ${NAME}…`} onChange={(e) => setText(e.target.value)} readOnly={listening} />
                {canListen && (
                    <button type="button" className={`kai-console__mic${listening ? " is-on" : ""}`} onClick={listening ? stop : start}
                        aria-pressed={listening} aria-label={listening ? "Stop listening" : "Speak your question"}>
                        <Icon name="voice" />
                    </button>
                )}
                <button type="submit" className="kai-btn kai-btn--primary" aria-label="Send"><Icon name="arrow" /></button>
            </form>
            <div className="kai-console__bar">
                <LensPicker value={lens} onChange={setLens} idPrefix="nyansa-lens" />
                {turns.length > 0 && (
                    <button type="button" className="kai-console__new" onClick={newChat}>
                        New chat
                    </button>
                )}
                {canSpeak && (
                    <label className="kai-check">
                        <input type="checkbox" checked={voiceOn} onChange={toggleVoice} /> Speak replies
                    </label>
                )}
                <span className="kai-console__hint"><kbd>Ctrl</kbd> <kbd>K</kbd> to type</span>
            </div>
            <p className="kai-console__note">
                {NAME} answers from K·AI's checked catalog and cites every tool. Voice input uses your browser's speech recognition, which may send audio to the browser maker; K·AI never receives it.
            </p>
        </div>
    );
};

export default Assistant;
