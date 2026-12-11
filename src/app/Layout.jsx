import { useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { KbBar, KbFooter } from "@/kb/KbChrome.jsx";
import Brand from "@/components/brand/Brand";
import Weave from "@/components/brand/Weave";
import KeyPanel from "@/features/claude/KeyPanel";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { KeyContext } from "@/lib/keyContext";
import { loadKey } from "@/lib/ai";
import { loadClaudeOn, saveClaudeOn } from "@/lib/thread";

const LEGAL = "https://github.com/kevinbenii/k-ai/blob/main/LEGAL.md";

const Layout = () => {
    const [apiKey, setApiKey] = useState(loadKey);
    const [claudeOn, setClaudeOnState] = useState(loadClaudeOn);
    const [panelOpen, setPanelOpen] = useState(false);
    const location = useLocation();

    const setClaudeOn = (on) => {
        setClaudeOnState(on);
        saveClaudeOn(on);
    };

    // New page: go to the top and move focus to the main content
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    const keyState = useMemo(() => ({ apiKey, setApiKey, claudeOn, setClaudeOn, openPanel: () => setPanelOpen(true) }), [apiKey, claudeOn]);
    const claudeActive = Boolean(apiKey) && claudeOn;

    return (
        <KeyContext.Provider value={keyState}>
            <div className="kb kai" data-kb-project="kai">
                <a className="kb-skip" href="#main" onClick={(event) => { event.preventDefault(); document.getElementById("main")?.focus(); }}>Skip to content</a>
                <KbBar project="kai" />
                <header className="kai-header">
                    <div className="kai-header__inner">
                        <Brand />
                        <nav className="kai-nav" aria-label="K·AI">
                            <NavLink to="/" end>Home</NavLink>
                            <NavLink to="/ask">Ask</NavLink>
                            <NavLink to="/catalog">Catalog</NavLink>
                            <NavLink to="/compare">Compare</NavLink>
                            <NavLink to="/method">Method</NavLink>
                        </nav>
                        <div className="kai-header__actions">
                            <button type="button" className={`kai-mode${claudeActive ? " is-on" : ""}`} aria-expanded={panelOpen}
                                onClick={() => setPanelOpen(!panelOpen)}>
                                <Icon name={claudeActive ? "spark" : "key"} />
                                <span>{claudeActive ? "Claude mode on" : "Local mode"}</span>
                            </button>
                            <Button to="/ask" variant="primary" size="sm" className="kai-header__ask">Ask K·AI</Button>
                        </div>
                    </div>
                    <Weave />
                </header>
                {panelOpen && (
                    <KeyPanel apiKey={apiKey} setApiKey={setApiKey} claudeOn={claudeOn} setClaudeOn={setClaudeOn} onClose={() => setPanelOpen(false)} />
                )}
                <main id="main" tabIndex={-1}>
                    <Outlet />
                </main>
                <KbFooter project="kai" legalHref={LEGAL}
                    note="An answer engine for choosing AI tools. Answers come from a hand-checked catalog with numbered sources; Claude mode is optional and uses your own key." />
            </div>
        </KeyContext.Provider>
    );
};

export default Layout;
