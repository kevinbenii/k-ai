import { answerLocally } from "@/lib/answer";
import { evaluate } from "@/lib/evaluate";

const citesInRange = (brief) => {
    const all = [brief.bottomLine, ...brief.points, ...brief.watchOuts];
    for (const claim of all) {
        expect(claim.cites.length).toBeGreaterThan(0);
        for (const n of claim.cites) {
            expect(n).toBeGreaterThanOrEqual(1);
            expect(n).toBeLessThanOrEqual(brief.sources.length);
        }
        for (const m of claim.text.matchAll(/\[(\d+)\]/g)) expect(Number(m[1])).toBeLessThanOrEqual(brief.sources.length);
    }
};

describe("local briefs", () => {
    test.each([
        ["map hurricane shelters and flood risk", "search"],
        ["Compare Otter vs Whisper", "compare"],
        ["Alternatives to Grammarly", "alternatives"],
        ["What is NotebookLM?", "profile"]
    ])("%s: every claim cites a real source", (question, intent) => {
        const brief = answerLocally(question, { lens: "analyst" });
        expect(brief.intent).toBe(intent);
        expect(brief.mode).toBe("local");
        citesInRange(brief);
        expect(brief.grounding.cited).toBe(brief.grounding.total);
        expect(brief.followUps.length).toBeGreaterThan(0);
    });

    test("a compare brief puts both tools first", () => {
        const brief = answerLocally("Canva or Gamma for slides?");
        expect(brief.sources.map((s) => s.id)).toEqual(["canva", "gamma"]);
    });

    test("a follow-up narrows the previous answer", () => {
        const first = answerLocally("image generation and design");
        const next = answerLocally("which of these are free?", { previous: first });
        expect(next.notes.join(" ")).toMatch(/previous/);
        expect(next.results.every((r) => first.resultIds.includes(r.tool.id) && r.tool.pricing !== "paid")).toBe(true);
    });

    test("no match says so and offers ways forward", () => {
        const brief = answerLocally("zzzz qqqq");
        expect(brief.intent).toBe("none");
        expect(brief.sources).toEqual([]);
        expect(brief.followUps.length).toBe(3);
    });
});

describe("benchmark", () => {
    test("stays above the published floor", () => {
        const result = evaluate({ lens: "student" });
        expect(result.questions).toBe(75);
        expect(result.core.hit3).toBeGreaterThanOrEqual(95);
        expect(result.hard.hit3).toBeGreaterThanOrEqual(90);
        expect(result.holdout.questions).toBe(10);
        expect(result.holdout.hit3).toBeGreaterThanOrEqual(90);
        expect(result.holdout2.questions).toBe(10);
        expect(result.holdout2.hit3).toBeGreaterThanOrEqual(80);
    });
});
