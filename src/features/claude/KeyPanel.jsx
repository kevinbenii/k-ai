import { useState } from "react";
import { isValidKey, saveKey, forgetKey, isKeyRemembered, MODEL } from "@/lib/ai";
import Icon from "@/components/ui/Icon";

// Bring-your-own-key panel for Claude mode
const KeyPanel = ({ apiKey, setApiKey, claudeOn, setClaudeOn, onClose }) => {
    const [keyInput, setKeyInput] = useState("");
    const [remember, setRemember] = useState(isKeyRemembered);
    const [error, setError] = useState("");

    const save = (event) => {
        event.preventDefault();
        if (!isValidKey(keyInput)) {
            setError("That doesn't look like an Anthropic API key (it starts with sk-ant-).");
            return;
        }
        saveKey(keyInput, remember);
        setApiKey(keyInput.trim());
        setClaudeOn(true);
        setKeyInput("");
        setError("");
    };

    const forget = () => {
        forgetKey();
        setApiKey("");
        setRemember(false);
    };

    return (
        <section className="kai-keypanel" aria-labelledby="keypanel-title">
            <div className="kai-keypanel__inner">
                <div>
                    <h2 id="keypanel-title"><Icon name="spark" /> Claude mode</h2>
                    <p>
                        K·AI always answers from its catalog with numbered sources, no key needed. With your own Anthropic API key,
                        Claude ({MODEL}) writes the brief in plain language from those same sources, and K·AI drops any claim that
                        doesn't cite one.
                    </p>
                    <p className="kai-muted">Your key goes only to api.anthropic.com and is billed to your Anthropic account. It is kept for this tab only unless you tick "Remember".</p>
                </div>
                {apiKey ? (
                    <div className="kai-keypanel__state kai-glass">
                        <p><strong>Key added</strong> {isKeyRemembered() ? "(remembered on this device)" : "(this tab only)"}.</p>
                        <label className="kai-switch">
                            <input type="checkbox" checked={claudeOn} onChange={(event) => setClaudeOn(event.target.checked)} />
                            <span>Use Claude for new briefs</span>
                        </label>
                        <div className="kai-row">
                            <button type="button" className="kai-btn kai-btn--ghost" onClick={forget}>Forget key</button>
                            <button type="button" className="kai-btn" onClick={onClose}>Done</button>
                        </div>
                    </div>
                ) : (
                    <form className="kai-keypanel__form kai-glass" onSubmit={save}>
                        <label htmlFor="kai-key">Anthropic API key</label>
                        <input id="kai-key" type="password" autoComplete="off" spellCheck="false" value={keyInput}
                            placeholder="sk-ant-…" onChange={(event) => setKeyInput(event.target.value)} />
                        <label className="kai-check">
                            <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
                            Remember on this device
                        </label>
                        {error && <p className="kai-error" role="alert">{error}</p>}
                        <div className="kai-row">
                            <button type="button" className="kai-btn kai-btn--ghost" onClick={onClose}>Not now</button>
                            <button type="submit" className="kai-btn kai-btn--primary">Save key</button>
                        </div>
                    </form>
                )}
            </div>
        </section>
    );
};

export default KeyPanel;
