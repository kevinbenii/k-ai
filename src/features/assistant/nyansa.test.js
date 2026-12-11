import { classify, reply, spoken, replay, greeting, NAME } from "@/features/assistant/nyansa";

test("small talk is recognised", () => {
    expect(classify("hi")).toBe("greet");
    expect(classify("Who are you?")).toBe("identity");
    expect(classify("what can you do")).toBe("help");
    expect(classify("thanks!")).toBe("thanks");
    expect(classify("start over")).toBe("clear");
    expect(classify("I'm an analyst")).toBe("lens");
    expect(classify("tools to transcribe lectures")).toBe("ask");
});

test("answers are grounded in numbered catalog sources and offer a next step", () => {
    const r = reply("Which tools can translate or transcribe Twi?");
    expect(r.kind).toBe("answer");
    expect(r.text).toMatch(/\[1\]/);
    expect(r.brief.sources.length).toBeGreaterThan(1);
    expect(r.nudge).toMatch(/compare|free/i);
    expect(spoken(r)).not.toMatch(/\[\d+\]/);
});

test("follow-ups use the previous answer", () => {
    const first = reply("design images for marketing");
    const next = reply("Which of these are free?", { previous: first.brief });
    expect(next.kind).toBe("answer");
    const ids = new Set(first.brief.resultIds);
    for (const r of next.brief.results) expect(ids.has(r.tool.id)).toBe(true);
});

test("telling it who you are changes the lens", () => {
    expect(reply("I'm a developer").lens).toBe("builder");
    expect(reply("I am a consultant").lens).toBe("strategist");
});

test("replay rebuilds memory and honours clear", () => {
    const { turns, previous } = replay([{ q: "design images for marketing", lens: "student" }, { q: "which of these are free?", lens: "student" }]);
    expect(turns).toHaveLength(2);
    expect(previous).not.toBeNull();
    expect(replay([{ q: "design images", lens: "student" }, { q: "start over", lens: "student" }]).turns).toHaveLength(0);
});

test("greeting uses the assistant's own name and the time of day", () => {
    expect(greeting(new Date(2026, 0, 1, 9))).toMatch(new RegExp(`^Good morning\\. I'm ${NAME}`));
    expect(greeting(new Date(2026, 0, 1, 20))).toMatch(/^Good evening/);
});

test("very long input is capped", () => {
    expect(() => reply("a".repeat(5000))).not.toThrow();
});
