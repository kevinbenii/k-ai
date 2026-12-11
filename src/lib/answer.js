// Builds a "brief" (K·AI's answer format) from catalog cards, with no AI model.
// Every sentence is assembled from catalog fields and carries the number of the card it came from,
// so the no-key answer is grounded by construction.
import { toolById, PRICING } from "../data/catalog";
import { parseQuestion, search, similarTools, activeConstraints, LENSES, safeLens } from "./search";

const CONSTRAINT_LABEL = {
    free: "free or free-tier",
    open: "open-source",
    local: "able to run on your own computer",
    api: "with a developer API"
};

const lowerFirst = (text) => (text ? text.charAt(0).toLowerCase() + text.slice(1) : "");
const stripDot = (text) => String(text || "").replace(/\.\s*$/, "");
const listJoin = (items) => items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const pricingPhrase = (tool) => ({
    free: "is free",
    freemium: "has a free tier with paid plans",
    paid: "is paid",
    open: "is open source"
}[tool.pricing]);

// Numbered sources: the order they are first cited in
const makeSources = (tools) => {
    const sources = [];
    const n = (tool) => {
        let i = sources.findIndex((s) => s.id === tool.id);
        if (i === -1) { sources.push(tool); i = sources.length - 1; }
        return i + 1;
    };
    tools.forEach(n);
    return { sources, n };
};

const followUpsFor = ({ intent, results, constraints, lens }) => {
    const ups = [];
    const [a, b] = results.map((r) => r.tool);
    if (intent !== "compare" && a && b) ups.push(`Compare ${a.name} vs ${b.name}`);
    if (a && intent !== "alternatives") ups.push(`Alternatives to ${a.name}`);
    if (!constraints.free && results.some((r) => r.tool.pricing === "paid")) ups.push("Which of these are free?");
    if (!constraints.local && results.length > 1) ups.push("Which of these work offline?");
    if (intent === "compare" && a) ups.push(`What should I watch out for with ${a.name}?`);
    if (lens !== "strategist" && a) ups.push(`What does ${a.name} cost a team?`);
    return [...new Set(ups)].slice(0, 4);
};

// ---------- Brief builders ----------

const searchBrief = (parsed, lens, previous) => {
    const within = parsed.refersBack ? previous.resultIds : null;
    const results = search(parsed.text, { lens, constraints: parsed.constraints, within });
    if (results.length === 0) return null;
    const { sources, n } = makeSources(results.map((r) => r.tool));
    const [first, second, third] = results.map((r) => r.tool);

    const bottomLine = {
        text: `Start with ${first.name} [${n(first)}]: ${lowerFirst(stripDot(first.summary))}.` +
            (second ? ` ${second.name} [${n(second)}] is the strongest alternative, best for ${second.goodFor[0]}.` : ""),
        cites: second ? [n(first), n(second)] : [n(first)]
    };
    const points = results.slice(0, 4).map(({ tool }) => ({
        text: `${tool.name} is best for ${listJoin(tool.goodFor.slice(0, 2))}. It ${pricingPhrase(tool)} and runs on ${listJoin(tool.access.slice(0, 3))}.`,
        cites: [n(tool)]
    }));
    if (third && !results.slice(0, 4).some((r) => r.tool.id === third.id)) {
        points.push({ text: `${third.name} is also a fit: ${lowerFirst(stripDot(third.summary))}.`, cites: [n(third)] });
    }
    return { results, sources, bottomLine, points, n };
};

const compareBrief = (parsed) => {
    const tools = parsed.ids.map(toolById).filter(Boolean);
    const results = tools.map((tool) => ({ tool, fit: 100, matched: [] }));
    const { sources, n } = makeSources(tools);
    const [a, b] = tools;
    const same = a.category === b.category;
    const bottomLine = {
        text: same
            ? `${a.name} [${n(a)}] and ${b.name} [${n(b)}] are both ${a.category.toLowerCase()} tools. Pick ${a.name} for ${a.goodFor[0]}; pick ${b.name} for ${b.goodFor[0]}.`
            : `${a.name} [${n(a)}] and ${b.name} [${n(b)}] solve different problems: ${a.name} is ${a.category.toLowerCase()}, ${b.name} is ${b.category.toLowerCase()}. Many people use both.`,
        cites: [n(a), n(b)]
    };
    const points = tools.map((tool) => ({
        text: `${tool.name}: ${lowerFirst(stripDot(tool.summary))}. It ${pricingPhrase(tool)}${tool.local ? " and can run on your own computer" : ""}${tool.api ? " and has a developer API" : ""}.`,
        cites: [n(tool)]
    }));
    const cheaper = tools.filter((tool) => tool.pricing !== "paid");
    if (cheaper.length && cheaper.length < tools.length) {
        points.push({ text: `On cost, ${listJoin(cheaper.map((tool) => tool.name))} ${cheaper.length > 1 ? "let" : "lets"} you start without paying.`, cites: cheaper.map(n) });
    }
    return { results, sources, bottomLine, points, n };
};

const alternativesBrief = (parsed, lens) => {
    const base = toolById(parsed.ids[0]);
    const results = similarTools(base.id, { constraints: parsed.constraints, limit: 5 });
    if (results.length === 0) return null;
    const { sources, n } = makeSources([base, ...results.map((r) => r.tool)]);
    const [first, second] = results.map((r) => r.tool);
    const bottomLine = {
        text: `The closest alternative to ${base.name} [${n(base)}] is ${first.name} [${n(first)}]` +
            (second ? `, followed by ${second.name} [${n(second)}].` : ".") +
            ` ${first.name} ${pricingPhrase(first)}.`,
        cites: second ? [n(base), n(first), n(second)] : [n(base), n(first)]
    };
    const points = results.map(({ tool }) => ({
        text: `${tool.name} (${tool.category}) is best for ${listJoin(tool.goodFor.slice(0, 2))}.`,
        cites: [n(tool)]
    }));
    return { results, sources, bottomLine, points, n, lens };
};

const profileBrief = (parsed, lens) => {
    const tool = toolById(parsed.ids[0]);
    const related = similarTools(tool.id, { limit: 3 });
    const results = [{ tool, fit: 100, matched: [] }, ...related];
    const { sources, n } = makeSources(results.map((r) => r.tool));
    const bottomLine = { text: `${tool.name}, by ${tool.maker}: ${lowerFirst(stripDot(tool.summary))}.`, cites: [n(tool)] };
    const points = [
        { text: `Best for ${listJoin(tool.goodFor)}.`, cites: [n(tool)] },
        { text: `Cost: ${PRICING[tool.pricing].toLowerCase()}. Runs on ${listJoin(tool.access)}.${tool.api ? " It has a developer API." : ""}${tool.local ? " It can run on your own computer." : ""}`, cites: [n(tool)] }
    ];
    if (related.length) {
        points.push({ text: `Similar tools: ${listJoin(related.map((r) => r.tool.name))}.`, cites: related.map((r) => n(r.tool)) });
    }
    return { results, sources, bottomLine, points, n, lens };
};

// ---------- Public ----------

export const answerLocally = (question, { lens = "student", previous = null } = {}) => {
    lens = safeLens(lens);
    const parsed = parseQuestion(question, previous);
    let built = null;
    if (parsed.intent === "compare" && parsed.ids.length >= 2) built = compareBrief(parsed);
    else if (parsed.intent === "alternatives") built = alternativesBrief(parsed, lens);
    else if (parsed.intent === "profile") built = profileBrief(parsed, lens);
    else built = searchBrief(parsed, lens, previous);

    const notes = [];
    const active = activeConstraints(parsed.constraints);
    if (active.length) notes.push(`Only tools that are ${listJoin(active.map((c) => CONSTRAINT_LABEL[c]))}.`);
    if (parsed.refersBack) notes.push(`Follow-up: looked within your previous ${previous.resultIds.length} results.`);
    notes.push(`Ranked with the ${LENSES[lens].label} lens (${LENSES[lens].hint}).`);

    if (!built) {
        return {
            question: parsed.text, lens, intent: "none", mode: "local", sources: [], results: [], resultIds: [],
            bottomLine: { text: "K·AI's catalog has no tool that matches this yet. Try different words, drop a filter such as \"free\", or browse the catalog.", cites: [] },
            points: [], watchOuts: [], notes,
            followUps: ["Best free AI tools for students", "AI tools for data analysis", "Tools that run offline"],
            grounding: { cited: 0, total: 0 }
        };
    }

    const { results, sources, bottomLine, points, n } = built;
    const watchOuts = results.slice(0, 3).map(({ tool }) => ({ text: `${tool.name}: ${tool.watchOut}`, cites: [n(tool)] }));
    const total = 1 + points.length + watchOuts.length;
    return {
        question: parsed.text, lens, intent: parsed.intent, mode: "local",
        sources, results, resultIds: results.map((r) => r.tool.id),
        bottomLine, points, watchOuts, notes,
        followUps: followUpsFor({ intent: parsed.intent, results, constraints: parsed.constraints, lens }),
        grounding: { cited: total, total }
    };
};
