// K·AI retrieval: a small BM25 search over the catalog, plus a question parser.
// Runs entirely in the browser, so the no-key experience needs no server and no AI model.
import catalog from "@/data/catalog";

export const MAX_QUERY = 300;

const STOP = new Set(("a an and are as at be best but by can could do does for from get good great help i i'm in into is it its " +
    "me my need of on or our should so some that the their them there these this those to tool tools use using want " +
    "we what when where which who why will with would you your ai app apps something like").split(" "));

// Everyday words mapped to the words the catalog uses
const SYNONYMS = {
    slides: "presentation", slide: "presentation", deck: "presentation", powerpoint: "presentation",
    essay: "writing", essays: "writing", paper: "writing", blog: "writing", copy: "copywriting",
    debug: "coding", debugging: "coding", program: "coding", programming: "coding", code: "coding", developer: "coding",
    bug: "debug", bugs: "debug",
    excel: "spreadsheet", sheets: "spreadsheet", csv: "spreadsheet", dashboards: "dashboard", bi: "dashboard",
    hurricane: "hurricane", hurricanes: "hurricane", storm: "hurricane", storms: "hurricane", flooding: "flood", floods: "flood",
    map: "maps", mapping: "maps", geospatial: "gis",
    translate: "translation", translator: "translation", akan: "twi", asante: "twi", ghanaian: "ghana",
    transcribe: "transcription", transcript: "transcription", dictation: "transcription",
    shift: "shifts", roster: "scheduling", rota: "scheduling", schedule: "scheduling", caregivers: "caregiver", nurses: "staff",
    homecare: "homecare", "home-care": "homecare",
    shopify: "shopify", ecommerce: "ecommerce", "e-commerce": "ecommerce", store: "store", shop: "store",
    papers: "papers", studies: "studies", literature: "literature",
    cheap: "free", budget: "free", "no-cost": "free",
    offline: "offline", privacy: "private", confidential: "private",
    students: "student", college: "student", class: "student", classes: "student", homework: "student",
    meeting: "meeting", meetings: "meeting", lectures: "lecture",
    picture: "images", pictures: "images", photos: "images", image: "images", art: "images",
    voiceover: "voice", speak: "voice", speech: "speech",
    // Everyday vocabulary (added 2026-12-11; checked on the holdout set, which was written first).
    // A value with several words expands the query to all of them.
    crash: "debug coding", crashing: "debug coding", crashes: "debug coding", error: "debug coding", errors: "debug coding",
    exception: "debug coding", broken: "debug", script: "coding", scripts: "coding", javascript: "coding",
    professional: "tone writing", formal: "tone writing", casual: "tone writing", polish: "edit tone", wording: "reword",
    recorded: "audio transcription", recording: "audio transcription", recordings: "audio transcription",
    interview: "transcription", memo: "audio transcription", memos: "audio transcription",
    machine: "local laptop", computer: "local laptop", device: "local", chatbot: "chat", chatbots: "chat",
    nurse: "staff shifts", care: "caregiver homecare", staffing: "staff scheduling", weekend: "shifts", weekends: "shifts",
    internet: "web", online: "web", source: "sources citations", cite: "citations", fact: "citations research", facts: "citations research",
    // Privacy and local-use wording (added 2026-12-16; checked on holdout v2, which was written first).
    // Words that appear in holdout v2 were left out on purpose so it stays an honest test.
    cloud: "private local", chatting: "chat", chats: "chat", secret: "private", sensitive: "private", personal: "private"
};

// Light stemming so "summaries" matches "summarize" and "charts" matches "chart"
const stem = (word) => {
    if (word.length <= 4) return word;
    return word
        .replace(/(ies)$/, "y")
        .replace(/(izing|ising|ize|ise|ized|ised)$/, "iz")
        .replace(/(ings|ing)$/, "")
        .replace(/(ed)$/, "")
        .replace(/(es)$/, "e")
        .replace(/s$/, "");
};

// Phrases read as one idea before splitting, so "machine learning" is not taken as "my machine" (local).
const PHRASES = [[/\bmachine[\s-]+learning\b/g, "ml"], [/\bon[\s-]+device\b/g, "local"]];

export const tokenize = (text) => PHRASES.reduce((t, [re, to]) => t.replace(re, to), String(text || "").toLowerCase())
    .replace(/[^a-z0-9+#\s-]/g, " ")
    .split(/[\s-]+/)
    .filter((word) => word && !STOP.has(word))
    .flatMap((word) => (Object.hasOwn(SYNONYMS, word) ? SYNONYMS[word].split(" ") : [word]).map(stem));

// ---------- Index ----------

// Field weights: a word in the name counts more than a word in the summary
const FIELDS = [["name", 3], ["tags", 2], ["category", 2], ["goodFor", 1.5], ["summary", 1], ["maker", 1]];

const fieldText = (tool, field) => (Array.isArray(tool[field]) ? tool[field].join(" ") : tool[field]);

export const buildIndex = (tools) => {
    const docs = tools.map((tool) => {
        const tf = new Map();
        let length = 0;
        for (const [field, weight] of FIELDS) {
            for (const term of tokenize(fieldText(tool, field))) {
                tf.set(term, (tf.get(term) || 0) + weight);
                length += weight;
            }
        }
        return { tool, tf, length };
    });
    const df = new Map();
    for (const doc of docs) {
        for (const term of doc.tf.keys()) df.set(term, (df.get(term) || 0) + 1);
    }
    const avgLength = docs.reduce((sum, doc) => sum + doc.length, 0) / Math.max(docs.length, 1);
    return { docs, df, avgLength, size: docs.length };
};

const K1 = 1.2;
const B = 0.75;

const bm25 = (index, doc, terms) => {
    let score = 0;
    const matched = [];
    for (const term of terms) {
        const freq = doc.tf.get(term);
        if (!freq) continue;
        const n = index.df.get(term) || 0;
        const idf = Math.log(1 + (index.size - n + 0.5) / (n + 0.5));
        score += idf * (freq * (K1 + 1)) / (freq + K1 * (1 - B + B * doc.length / index.avgLength));
        matched.push(term);
    }
    return { score, matched };
};

const defaultIndex = buildIndex(catalog);

// ---------- Lenses ----------

// A lens reorders results for the reader's goal. It never hides a tool.
export const LENSES = {
    student: { label: "Student", hint: "Free first, easy to learn", boost: ["free", "student", "learn", "study", "beginner"], pricing: ["free", "freemium", "open"] },
    builder: { label: "Builder", hint: "APIs, open source, code", boost: ["developer", "api", "open", "python", "coding"], api: true },
    analyst: { label: "Analyst", hint: "Data, dashboards, evidence", boost: ["data", "analytic", "dashboard", "sql", "spreadsheet", "research", "chart"] },
    strategist: { label: "Strategist", hint: "Teams, cost, risk", boost: ["business", "team", "enterprise", "consult", "workflow", "small"] }
};
export const LENS_IDS = Object.keys(LENSES);
export const safeLens = (lens) => (LENSES[lens] ? lens : "student");

// ---------- Question parsing ----------

const allAliases = catalog
    .flatMap((tool) => tool.aliases.map((alias) => ({ alias, id: tool.id })))
    .sort((a, b) => b.alias.length - a.alias.length);

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const aliasPatterns = allAliases.map(({ alias, id }) => ({ id, re: new RegExp(`(^|[^a-z0-9])${escapeRegex(alias)}([^a-z0-9]|$)`, "i") }));

// Tools named in the question, in the order they appear (longest alias wins: "github copilot" before "copilot")
export const findNamedTools = (question) => {
    let text = ` ${String(question).toLowerCase()} `;
    const found = [];
    for (const { id, re } of aliasPatterns) {
        const match = re.exec(text);
        if (match) {
            if (!found.some((f) => f.id === id)) found.push({ id, at: match.index });
            text = text.slice(0, match.index) + " ".repeat(match[0].length) + text.slice(match.index + match[0].length);
        }
    }
    return found.sort((a, b) => a.at - b.at).map((f) => f.id);
};

export const findConstraints = (question) => {
    const q = String(question).toLowerCase();
    return {
        free: /\b(free|no[- ]cost|cheap|budget|without paying|zero cost)\b/.test(q),
        open: /\bopen[- ]?source\b|\bopen weights?\b/.test(q),
        local: /\b(offline|local(ly)?|on my (own )?(computer|laptop|machine)|private|privacy|confidential|self[- ]hosted)\b/.test(q),
        api: /\b(api|sdk|developer access|integrate)\b/.test(q)
    };
};

const FOLLOW_UP = /\b(these|those|them|they|it|which one|the top|top (two|2|three|3)|first one|second one|of the above)\b/i;

export const parseQuestion = (question, previous) => {
    const text = String(question || "").slice(0, MAX_QUERY).trim();
    const named = findNamedTools(text);
    const constraints = findConstraints(text);
    const q = text.toLowerCase();
    const refersBack = Boolean(previous && previous.resultIds && previous.resultIds.length && FOLLOW_UP.test(text));

    let intent = "search";
    let ids = named;
    if (refersBack && /\b(compare|vs\.?|versus|difference|better)\b|top (two|2|three|3)/.test(q) && named.length < 2) {
        intent = "compare";
        ids = previous.resultIds.slice(0, /three|3/.test(q) ? 3 : 2);
    } else if (named.length >= 2) {
        intent = "compare";
        ids = named.slice(0, 3);
    } else if (named.length === 1 && /\b(alternatives?|instead of|similar to|replace|replacement|competitors?|other than|like)\b/.test(q)) {
        intent = "alternatives";
    } else if (named.length === 1) {
        intent = "profile";
    }
    return { text, intent, ids, constraints, refersBack };
};

// ---------- Search ----------

const passes = (tool, constraints) =>
    (!constraints.free || ["free", "freemium", "open"].includes(tool.pricing)) &&
    (!constraints.open || tool.pricing === "open") &&
    (!constraints.local || tool.local) &&
    (!constraints.api || tool.api);

export const activeConstraints = (constraints) => Object.keys(constraints || {}).filter((key) => constraints[key]);

// Returns ranked results: { tool, score, fit (0-100), matched terms }
export const search = (question, { lens = "student", constraints = {}, within = null, limit = 6, index = defaultIndex } = {}) => {
    const terms = [...new Set(tokenize(String(question).slice(0, MAX_QUERY)))];
    const lensInfo = LENSES[safeLens(lens)];
    const lensTerms = lensInfo.boost.map(stem);
    const pool = index.docs.filter((doc) => (!within || within.includes(doc.tool.id)) && passes(doc.tool, constraints));

    let ranked = pool.map((doc) => {
        const { score, matched } = bm25(index, doc, terms);
        if (score <= 0) return null;
        let boost = 1;
        for (const term of lensTerms) if (doc.tf.has(term)) boost += 0.06;
        if (lensInfo.pricing && lensInfo.pricing.includes(doc.tool.pricing)) boost += 0.08;
        if (lensInfo.api && doc.tool.api) boost += 0.08;
        return { tool: doc.tool, score: score * boost, matched };
    }).filter(Boolean);

    // A follow-up like "which of these are free?" may have no topic words: keep the earlier results
    if (ranked.length === 0 && within) {
        ranked = pool.map((doc, i) => ({ tool: doc.tool, score: 1 - i * 0.01, matched: [] }));
        ranked.sort((a, b) => within.indexOf(a.tool.id) - within.indexOf(b.tool.id));
    }

    ranked.sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name));
    const top = ranked.length ? ranked[0].score : 1;
    return ranked.slice(0, limit).map((r) => ({ ...r, fit: Math.max(5, Math.round((r.score / top) * 100)) }));
};

// Tools most like one tool: same category first, then shared tags
export const similarTools = (id, { constraints = {}, limit = 4 } = {}) => {
    const base = catalog.find((tool) => tool.id === id);
    if (!base) return [];
    const baseTags = new Set(tokenize(base.tags));
    return catalog
        .filter((tool) => tool.id !== id && passes(tool, constraints))
        .map((tool) => {
            const tags = tokenize(tool.tags);
            const shared = tags.filter((tag) => baseTags.has(tag)).length;
            const jaccard = shared / (new Set([...tags, ...baseTags]).size || 1);
            return { tool, score: jaccard + (tool.category === base.category ? 0.35 : 0) };
        })
        .filter((r) => r.score > 0.08)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((r, i, all) => ({ ...r, fit: Math.max(5, Math.round((r.score / all[0].score) * 100)), matched: [] }));
};
