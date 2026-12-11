// The questions asked in this tab. Session storage only: nothing is sent anywhere or kept after the tab closes.
const KEY = "kai-thread";
export const MAX_TURNS = 12;

export const loadThread = () => {
    try {
        const data = JSON.parse(window.sessionStorage.getItem(KEY) || "[]");
        return Array.isArray(data) ? data.filter((t) => t && typeof t.q === "string").slice(-MAX_TURNS) : [];
    } catch (error) {
        return [];
    }
};

export const saveThread = (turns) => {
    try {
        window.sessionStorage.setItem(KEY, JSON.stringify(turns.slice(-MAX_TURNS).map(({ q, lens }) => ({ q, lens }))));
    } catch (error) {
        // storage blocked: the thread just isn't kept
    }
};

export const clearThread = () => {
    try {
        window.sessionStorage.removeItem(KEY);
    } catch (error) {
        // nothing stored
    }
};

const CLAUDE_KEY = "kai-claude-on";
export const loadClaudeOn = () => {
    try {
        return window.sessionStorage.getItem(CLAUDE_KEY) !== "off";
    } catch (error) {
        return true;
    }
};
export const saveClaudeOn = (on) => {
    try {
        window.sessionStorage.setItem(CLAUDE_KEY, on ? "on" : "off");
    } catch (error) {
        // ignore
    }
};
