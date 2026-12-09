import "./AiTryBox.css";
import { useState } from "react";
import aiTools from "../../lib/aiTools";
import { MAX_INPUT, isValidKey, loadKey, saveKey, forgetKey, isKeyRemembered, generate } from "../../lib/ai";

// Try a K·AI tool for real: the visitor's own Anthropic key, or a sample answer without one
const AiTryBox = (props) => {
    const tool = aiTools[props.tool];

    const [text, setText] = useState("");
    const [apiKey, setApiKey] = useState(loadKey);
    const [keyInput, setKeyInput] = useState("");
    const [remember, setRemember] = useState(isKeyRemembered);
    const [showKeyForm, setShowKeyForm] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState(null);
    const [isSample, setIsSample] = useState(false);

    const saveNewKey = (event) => {
        event.preventDefault();
        if (!isValidKey(keyInput)) {
            setError("That doesn't look like an Anthropic API key (it starts with sk-ant-).");
            return;
        }
        saveKey(keyInput, remember);
        setApiKey(keyInput.trim());
        setKeyInput("");
        setShowKeyForm(false);
        setError("");
    };

    const removeKey = () => {
        forgetKey();
        setApiKey("");
        setRemember(false);
    };

    const onGenerate = async () => {
        const input = text.trim();
        if (!input) {
            setError("Type or paste something first.");
            return;
        }
        if (!apiKey) {
            setShowKeyForm(true);
            setError("Add your Anthropic API key to run this, or press See a sample.");
            return;
        }
        setBusy(true);
        setError("");
        setResult(null);
        const answer = await generate({ tool, text: input, apiKey });
        setBusy(false);
        if (answer.error) {
            setError(answer.error);
        } else {
            setIsSample(false);
            setResult(answer.result);
        }
    };

    const showSample = () => {
        setText(tool.sample.input);
        setResult(tool.sample.result);
        setIsSample(true);
        setError("");
    };

    return (
        <div className="ai-try">
            <div className="try-box">
                <label htmlFor={"ai-input-" + props.tool} className="visually-hidden">Your text for {tool.name}</label>
                <textarea
                    id={"ai-input-" + props.tool}
                    value={text}
                    maxLength={MAX_INPUT}
                    placeholder={tool.placeholder}
                    onChange={(event) => setText(event.target.value)}
                    disabled={busy}></textarea>
                <div className="row">
                    <span className="count">{text.length.toLocaleString()}/{MAX_INPUT.toLocaleString()}</span>
                    <div className="buttons">
                        <button type="button" className="btn btn-secondary" onClick={showSample} disabled={busy}>See a sample</button>
                        <button type="button" className="btn btn-primary" onClick={onGenerate} disabled={busy}>{busy ? "Generating…" : "Generate"}</button>
                    </div>
                </div>
            </div>

            <div className="key-bar">
                {apiKey ? (
                    <>
                        <span>Using your Anthropic API key{remember ? " (remembered on this device)" : " (for this tab only)"}.</span>
                        <button type="button" className="link-button" onClick={removeKey}>Forget key</button>
                    </>
                ) : (
                    <>
                        <span>Runs on Claude with your own Anthropic API key. Your key stays in your browser.</span>
                        <button type="button" className="link-button" onClick={() => setShowKeyForm(!showKeyForm)}>{showKeyForm ? "Cancel" : "Add key"}</button>
                    </>
                )}
            </div>

            {showKeyForm && !apiKey && (
                <form className="key-form" onSubmit={saveNewKey}>
                    <label htmlFor={"ai-key-" + props.tool}>Anthropic API key</label>
                    <input
                        id={"ai-key-" + props.tool}
                        type="password"
                        autoComplete="off"
                        spellCheck="false"
                        value={keyInput}
                        placeholder="sk-ant-…"
                        onChange={(event) => setKeyInput(event.target.value)} />
                    <label className="remember">
                        <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
                        Remember on this device
                    </label>
                    <button type="submit" className="btn btn-primary">Save key</button>
                    <p className="hint">The key is sent only to Anthropic, and usage is billed to your Anthropic account. Without "Remember", it is cleared when you close this tab.</p>
                </form>
            )}

            {error && <p className="ai-error" role="alert">{error}</p>}

            {result && (
                <div className="ai-result" aria-live="polite">
                    {isSample && <span className="sample-tag">SAMPLE RESULT</span>}
                    <h3>{result.title}</h3>
                    {result.sections.map((section, index) => (
                        <div key={index} className="ai-section">
                            <h4>{section.heading}</h4>
                            {section.format === "code" ? (
                                section.items.map((item, i) => <pre key={i}><code>{item}</code></pre>)
                            ) : (
                                <ul>
                                    {section.items.map((item, i) => <li key={i}>{item}</li>)}
                                </ul>
                            )}
                        </div>
                    ))}
                    {!isSample && <p className="hint">AI can make mistakes. Check important details.</p>}
                </div>
            )}
        </div>
    );
};

export default AiTryBox;
