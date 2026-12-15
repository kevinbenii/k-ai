import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AskBox, { briefPath } from "@/features/ask/AskBox";
import BriefView from "@/features/brief/BriefView";
import Icon from "@/components/ui/Icon";
import { answerLocally } from "@/lib/answer";
import { askClaude } from "@/lib/ai";
import { safeLens, MAX_QUERY } from "@/lib/search";
import { loadThread, saveThread, clearThread, MAX_TURNS } from "@/lib/thread";
import { useKeyState } from "@/lib/keyContext";

// Rebuild saved turns (only questions are stored; local answers are recomputed)
const rebuild = (saved) => {
    const turns = [];
    for (const { q, lens } of saved) {
        const previous = turns.length ? turns[turns.length - 1].brief : null;
        turns.push({ q, lens, brief: answerLocally(q, { lens, previous }), claude: null, status: "done" });
    }
    return turns;
};

const Brief = () => {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const { apiKey, claudeOn, openPanel } = useKeyState();
    const q = (params.get("q") || "").slice(0, MAX_QUERY).trim();
    const lens = safeLens(params.get("lens"));
    const [turns, setTurns] = useState(() => rebuild(loadThread()));
    const [handled, setHandled] = useState("");
    const requested = useRef(new WeakSet());
    const endRef = useRef(null);

    // A new question in the URL adds a turn. This runs during render (React's pattern for
    // adjusting state when inputs change), so there is no extra effect pass.
    const key = q ? `${q}|${lens}` : "";
    if (key && key !== handled) {
        setHandled(key);
        const last = turns[turns.length - 1];
        if (!last || last.q !== q || last.lens !== lens) {   // a reload of the same question adds nothing
            const previous = last ? last.brief : null;
            const brief = answerLocally(q, { lens, previous });
            const useClaude = Boolean(apiKey) && claudeOn && brief.sources.length > 0;
            const turn = { q, lens, brief, earlier: last ? last.q : "", claude: null, status: useClaude ? "thinking" : "done" };
            setTurns([...turns, turn].slice(-MAX_TURNS));
        }
    }

    // Keep the thread in session storage
    useEffect(() => { saveThread(turns); }, [turns]);

    // Ask Claude for any turn that is waiting on it (each turn once)
    useEffect(() => {
        for (const turn of turns) {
            if (turn.status !== "thinking" || requested.current.has(turn)) continue;
            requested.current.add(turn);
            askClaude({ brief: turn.brief, earlier: turn.earlier, apiKey }).then(({ answer, error }) => {
                setTurns((current) => current.map((t) => (t === turn ? { ...t, claude: answer || null, claudeError: error || "", status: "done" } : t)));
            });
        }
    }, [turns, apiKey]);

    useEffect(() => {
        if (turns.length > 1 && endRef.current && endRef.current.scrollIntoView) {
            endRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, [turns.length]);

    const ask = (text) => navigate(briefPath(text, lens));

    // Share the latest question: the link re-runs it locally for whoever opens it (no answer text is sent anywhere).
    const [copied, setCopied] = useState({ msg: "", at: 0 });   // message is shown only for the thread length it was made at
    const copyLink = () => {
        const last = turns[turns.length - 1];
        if (!last) return;
        const url = `${window.location.origin}${window.location.pathname}#${briefPath(last.q, last.lens)}`;
        const at = turns.length;
        const done = (msg) => setCopied({ msg, at });
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(() => done("Link copied"), () => done("Copy failed: use the address bar"));
        } else {
            done("Copy failed: use the address bar");
        }
    };
    const copyMsg = copied.at === turns.length ? copied.msg : "";

    const startOver = () => {
        clearThread();
        setTurns([]);
        setHandled("");
        navigate("/");
    };

    if (!q && turns.length === 0) {
        return (
            <section className="kai-wrap kai-section kai-empty">
                <h1 className="kai-h2">No question yet</h1>
                <p>Ask K·AI which AI tool fits your task.</p>
                <AskBox id="ask-empty" />
            </section>
        );
    }

    return (
        <div className="kai-wrap kai-thread">
            <div className="kai-thread__bar">
                <p><strong>{turns.length}</strong> {turns.length === 1 ? "question" : "questions"} in this brief</p>
                <div className="kai-row">
                    {!apiKey && <button type="button" className="kai-btn kai-btn--ghost" onClick={openPanel}><Icon name="spark" /> Write it with Claude</button>}
                    <button type="button" className="kai-btn kai-btn--ghost" onClick={copyLink}><Icon name="upright" /> Copy link</button>
                    <button type="button" className="kai-btn kai-btn--ghost" onClick={startOver}><Icon name="plus" /> New brief</button>
                </div>
                <span className="kai-muted kai-thread__status" role="status">{copyMsg}</span>
            </div>
            {turns.map((turn, i) => (
                <div key={i} ref={i === turns.length - 1 ? endRef : undefined}>
                    <BriefView turn={turn} index={i} onAsk={ask} />
                </div>
            ))}
            <div className="kai-followup">
                <AskBox id="ask-follow" initialLens={lens} label="Ask a follow-up" placeholder="Ask a follow-up, e.g. “which of these are free?”" />
            </div>
            <p className="kai-muted kai-followup__hint">Follow-ups like “which of these work offline?” look within your last answer. <Link to="/method">How answers are built</Link></p>
        </div>
    );
};

export default Brief;
