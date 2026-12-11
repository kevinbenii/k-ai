// Nyansa (Akan for "wisdom"): K·AI's conversational assistant.
// It answers from the same catalog as the briefs, so every recommendation is grounded and numbered.
// Small talk is handled here too, so the assistant feels ready without any AI model.
import { answerLocally } from "@/lib/answer";
import { LENSES, safeLens, MAX_QUERY } from "@/lib/search";
import catalog from "@/data/catalog";

export const NAME = "Nyansa";
const KEY = "kai-nyansa";
export const MAX_MESSAGES = 24;

export const STARTERS = [
    "Which tools can translate or transcribe Twi?",
    "Help me pick a free AI tool for studying",
    "Compare ChatGPT vs Claude",
    "Tools to map hurricane shelters and flood risk"
];

const clean = (text) => String(text || "").replace(/\s+/g, " ").trim().slice(0, MAX_QUERY);
const stripMarkers = (text) => String(text).replace(/\s*\[\d+\]/g, "");

export const greeting = (date = new Date()) => {
    const h = date.getHours();
    const part = h < 5 ? "Working late" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    return `${part}. I'm ${NAME}, K·AI's assistant. Tell me what you're trying to get done and I'll find the right AI tool, with sources you can check.`;
};

const PATTERNS = [
    ["clear", /^(clear|reset|start over|new chat|forget (it|that|everything))\b/i],
    ["thanks", /^(thanks|thank you|thx|cheers|medaase|great|perfect|awesome)\b[!. ]*$/i],
    ["greet", /^(hi|hello|hey|yo|good (morning|afternoon|evening)|akwaaba|howdy)\b[!. ]*$/i],
    ["identity", /^(who|what) are you\b|your name\b|^are you (an? )?(ai|bot|human)/i],
    ["help", /^(help|what can you do|how does this work|how do (i|you) use)\b/i],
    ["lens", /^(i'?m|i am) (a |an )?(student|builder|developer|engineer|analyst|strategist|consultant|founder)\b/i]
];

export const classify = (text) => {
    const t = clean(text);
    if (!t) return "empty";
    for (const [kind, re] of PATTERNS) if (re.test(t)) return kind;
    return "ask";
};

const LENS_WORDS = { student: "student", builder: "builder", developer: "builder", engineer: "builder", analyst: "analyst", strategist: "strategist", consultant: "strategist", founder: "strategist" };

// One reply. `previous` is the last grounded brief, so "which of these are free?" works.
export const reply = (text, { lens = "student", previous = null } = {}) => {
    const q = clean(text);
    const kind = classify(q);
    lens = safeLens(lens);

    if (kind === "empty") return { kind, text: "Ask me anything about choosing an AI tool.", suggestions: STARTERS.slice(0, 3), lens };
    if (kind === "greet") return { kind, text: `Hello. What are you working on today? I can shortlist tools, compare two side by side, or find free and offline options.`, suggestions: STARTERS.slice(0, 3), lens };
    if (kind === "thanks") return { kind, text: "Any time. Want me to dig into one of those tools, or look for alternatives?", suggestions: previous && previous.results.length ? [`Alternatives to ${previous.results[0].tool.name}`, "Which of these are free?"] : STARTERS.slice(0, 2), lens };
    if (kind === "identity") return { kind, text: `I'm ${NAME}, which means wisdom in Akan. I'm the assistant inside K·AI. I answer from ${catalog.length} hand-checked AI tool cards and number every claim to its source. I run in your browser, and I can use Claude if you add your own key.`, suggestions: ["What can you do?", STARTERS[0]], lens };
    if (kind === "help") return { kind, text: "Ask in plain words, by typing or with the microphone. I'll reply with a short recommendation and numbered sources. Then narrow it down: ask which are free, which work offline, or compare two tools. Tell me who you are, for example \"I'm an analyst\", and I'll rank for that.", suggestions: STARTERS.slice(1, 4), lens };
    if (kind === "clear") return { kind, text: "Cleared. Fresh start: what do you need?", suggestions: STARTERS.slice(0, 3), lens, clear: true };
    if (kind === "lens") {
        const word = q.match(/(student|builder|developer|engineer|analyst|strategist|consultant|founder)/i)[1].toLowerCase();
        const next = LENS_WORDS[word];
        return { kind, text: `Got it. I'll rank for a ${LENSES[next].label.toLowerCase()}: ${LENSES[next].hint.toLowerCase()}. What do you need a tool for?`, suggestions: STARTERS.slice(0, 2), lens: next };
    }

    const brief = answerLocally(q, { lens, previous });
    if (!brief.results.length) {
        return { kind: "miss", text: `I couldn't find a tool in my catalog for that yet. Try describing the task, like "transcribe lectures" or "make slides".`, suggestions: brief.followUps, lens, brief: null };
    }
    const [a, b] = brief.results.map((r) => r.tool);
    const nudge = brief.intent === "compare" ? "Want the watch-outs for either one?"
        : b ? `Want me to compare ${a.name} and ${b.name}, or only show free options?`
            : `Want alternatives to ${a.name}?`;
    return { kind: "answer", text: brief.bottomLine.text, nudge, suggestions: brief.followUps.slice(0, 3), lens, brief };
};

// What gets read aloud: no citation markers, short
export const spoken = (message) => [stripMarkers(message.text), message.nudge || ""].join(" ").trim();

// ---------- Session memory (questions only; answers are rebuilt from the catalog) ----------

export const loadChat = () => {
    try {
        const data = JSON.parse(window.sessionStorage.getItem(KEY) || "[]");
        return Array.isArray(data) ? data.filter((m) => m && typeof m.q === "string").slice(-MAX_MESSAGES) : [];
    } catch {
        return [];
    }
};

export const saveChat = (turns) => {
    try {
        window.sessionStorage.setItem(KEY, JSON.stringify(turns.slice(-MAX_MESSAGES).map(({ q, lens }) => ({ q, lens }))));
    } catch {
        // storage blocked: the chat just isn't kept
    }
};

export const clearChat = () => {
    try {
        window.sessionStorage.removeItem(KEY);
    } catch {
        // nothing stored
    }
};

// Replays saved questions to rebuild the conversation (and its memory of the last brief)
export const replay = (saved) => {
    const turns = [];
    let lens = "student";
    let previous = null;
    for (const { q, lens: l } of saved) {
        const r = reply(q, { lens: l || lens, previous });
        if (r.clear) { turns.length = 0; previous = null; lens = r.lens; continue; }
        turns.push({ q, lens: r.lens, answer: r });
        lens = r.lens;
        if (r.brief) previous = r.brief;
    }
    return { turns, lens, previous };
};
