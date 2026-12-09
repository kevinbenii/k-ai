import { checkTool, safeToolLink, errorMessage } from "./tools";

const good = { name: "Quiz Maker", category: "Education and Research", description: "Makes quizzes from notes.", price: "Free", platform: "Web", img: { type: "image/png", size: 1000 } };

describe("checkTool", () => {
    test("accepts a complete tool", () => {
        expect(checkTool(good, true)).toBe("");
    });

    test("rejects names that are too short or too long", () => {
        expect(checkTool({ ...good, name: "Q" }, true)).toMatch(/Name/);
        expect(checkTool({ ...good, name: "x".repeat(31) }, true)).toMatch(/Name/);
    });

    test("rejects unknown categories", () => {
        expect(checkTool({ ...good, category: "Hacking" }, true)).toMatch(/category/);
    });

    test("needs an image when adding but not when editing", () => {
        expect(checkTool({ ...good, img: null }, true)).toMatch(/image/);
        expect(checkTool({ ...good, img: null }, false)).toBe("");
    });

    test("rejects files that are not images or are too big", () => {
        expect(checkTool({ ...good, img: { type: "application/pdf", size: 10 } }, true)).toMatch(/picture/);
        expect(checkTool({ ...good, img: { type: "image/png", size: 6 * 1024 * 1024 } }, true)).toMatch(/5 MB/);
    });

    test("ignores surrounding spaces", () => {
        expect(checkTool({ ...good, description: "   abc   " }, true)).toMatch(/Description/);
    });
});

describe("safeToolLink", () => {
    test("keeps links inside the site", () => {
        expect(safeToolLink({ link: "/study" })).toBe("/study");
    });

    test("blocks outside and script links", () => {
        expect(safeToolLink({ link: ["javascript", "alert(1)"].join(":"), category: "Coding and Technology" })).toBe("/coding");
        expect(safeToolLink({ link: "//evil.example", category: "Writing and Creativity" })).toBe("/writing");
        expect(safeToolLink({ link: "https://evil.example" })).toBe("/directory");
    });

    test("falls back when there is no link", () => {
        expect(safeToolLink({ category: "Business and Productivity" })).toBe("/business");
        expect(safeToolLink(null)).toBe("/directory");
    });
});

describe("errorMessage", () => {
    test("uses short plain text from the server", () => {
        expect(errorMessage({ response: { data: "Name is required" } }, "fallback")).toBe("Name is required");
    });

    test("falls back for objects, HTML, long text or no response", () => {
        expect(errorMessage({ response: { data: { error: 1 } } }, "fallback")).toBe("fallback");
        expect(errorMessage({ response: { data: "<html>oops</html>" } }, "fallback")).toBe("fallback");
        expect(errorMessage({ response: { data: "x".repeat(300) } }, "fallback")).toBe("fallback");
        expect(errorMessage(new Error("network"), "fallback")).toBe("fallback");
    });
});
