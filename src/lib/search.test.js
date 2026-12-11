import catalog, { CATEGORIES, PRICING } from "@/data/catalog";
import { tokenize, findNamedTools, findConstraints, parseQuestion, search, similarTools, LENS_IDS, safeLens, MAX_QUERY } from "@/lib/search";

describe("catalog", () => {
    test("every card is complete, unique and links to an https official site", () => {
        const ids = new Set();
        for (const tool of catalog) {
            expect(ids.has(tool.id)).toBe(false);
            ids.add(tool.id);
            expect(tool.url).toMatch(/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/|$)/);
            expect(CATEGORIES).toContain(tool.category);
            expect(Object.keys(PRICING)).toContain(tool.pricing);
            expect(tool.summary.length).toBeLessThanOrEqual(200);
            expect(tool.goodFor.length).toBeGreaterThanOrEqual(2);
            expect(tool.watchOut).toBeTruthy();
            expect(tool.aliases.length).toBeGreaterThan(0);
        }
    });

    test("the non-commercial model licence is flagged", () => {
        expect(catalog.find((t) => t.id === "nllb").watchOut).toMatch(/non-commercial/);
    });
});

describe("parsing", () => {
    test("expands everyday words to several catalog terms", () => {
        expect(tokenize("my script keeps crashing")).toEqual(expect.arrayContaining(tokenize("coding debug")));
        expect(tokenize("on my machine")).toEqual(tokenize("local laptop"));
    });

    test("ignores object property names in the synonym table", () => {
        expect(tokenize("constructor toString __proto__ hasOwnProperty")).toEqual(["constructor", "tostr", "__proto__", "hasownproperty"].map((w) => tokenize(w)[0]));
        expect(() => search("constructor __proto__ valueOf")).not.toThrow();
    });

    test("tokenizes with stop words, synonyms and light stemming", () => {
        expect(tokenize("Which tool should I use to debug my Python code?")).toEqual(tokenize("coding python coding"));
        expect(tokenize("Translate Akan")).toEqual(["translation", "twi"]);
    });

    test("finds named tools, longest name first", () => {
        expect(findNamedTools("GitHub Copilot vs Cursor")).toEqual(["github-copilot", "cursor"]);
        expect(findNamedTools("is copilot good in word")).toEqual(["ms-copilot"]);
        expect(findNamedTools("translate this")).toEqual([]);
    });

    test("finds limits such as free, open source, offline and API", () => {
        expect(findConstraints("free open-source tool that works offline with an API")).toEqual({ free: true, open: true, local: true, api: true });
        expect(findConstraints("best tool")).toEqual({ free: false, open: false, local: false, api: false });
    });

    test("detects compare, alternatives, profile and follow-ups", () => {
        expect(parseQuestion("Otter vs Whisper").intent).toBe("compare");
        expect(parseQuestion("alternatives to Grammarly").intent).toBe("alternatives");
        expect(parseQuestion("What is NotebookLM?").intent).toBe("profile");
        expect(parseQuestion("tools for slides").intent).toBe("search");
        const previous = { resultIds: ["gamma", "canva", "ms-copilot"] };
        const top = parseQuestion("compare the top two", previous);
        expect(top.intent).toBe("compare");
        expect(top.ids).toEqual(["gamma", "canva"]);
        expect(parseQuestion("which of these are free?", previous).refersBack).toBe(true);
    });

    test("caps question length and falls back to a valid lens", () => {
        expect(parseQuestion("a".repeat(1000)).text.length).toBe(MAX_QUERY);
        expect(safeLens("hacker")).toBe("student");
        expect(LENS_IDS).toEqual(["student", "builder", "analyst", "strategist"]);
    });
});

describe("search", () => {
    test("ranks the obvious tool first and scores fit from 5 to 100", () => {
        const results = search("transcribe Zoom meetings with action items");
        expect(results[0].tool.id).toBe("otter");
        expect(results[0].fit).toBe(100);
        expect(results.every((r) => r.fit >= 5 && r.fit <= 100)).toBe(true);
    });

    test("filters strictly by limits", () => {
        const offline = search("transcription speech", { constraints: { local: true } });
        expect(offline.length).toBeGreaterThan(0);
        expect(offline.every((r) => r.tool.local)).toBe(true);
        const free = search("dashboard", { constraints: { free: true } });
        expect(free.every((r) => r.tool.pricing !== "paid")).toBe(true);
    });

    test("a lens reorders but never hides tools", () => {
        const a = search("coding", { lens: "student", limit: 50 }).map((r) => r.tool.id).sort();
        const b = search("coding", { lens: "builder", limit: 50 }).map((r) => r.tool.id).sort();
        expect(a).toEqual(b);
    });

    test("a follow-up with no topic words keeps the earlier results", () => {
        const within = ["midjourney", "canva", "gamma"];
        const results = search("which of these", { within, constraints: { free: true } });
        expect(results.map((r) => r.tool.id)).toEqual(["canva", "gamma"]);
    });

    test("similar tools share a category or tags and exclude the tool itself", () => {
        const similar = similarTools("grammarly").map((r) => r.tool.id);
        expect(similar).not.toContain("grammarly");
        expect(similar).toContain("quillbot");
    });

    test("nonsense finds nothing", () => {
        expect(search("zzzz qqqq")).toEqual([]);
    });
});
