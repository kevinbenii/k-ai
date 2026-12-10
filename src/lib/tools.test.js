import { checkTool, safeToolLink, errorMessage, filterTools } from "./tools";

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

describe("filterTools", () => {
    const t = (name, category, price, extra = {}) => ({ _id: name, name, category, price, description: "A tool.", platform: "Web", ...extra });
    const list = [
        t("Zeta Notes", "Education and Research", "$10/month"),
        t("alpha Code", "Coding and Technology", "Free", { platform: "VS Code" }),
        t("Beta Write", "Writing and Creativity", "Freemium"),
    ];

    test("returns everything in server order by default", () => {
        expect(filterTools(list).map((x) => x.name)).toEqual(["Zeta Notes", "alpha Code", "Beta Write"]);
    });

    test("matches every word across fields, ignoring case", () => {
        expect(filterTools(list, { query: "CODE free" }).map((x) => x.name)).toEqual(["alpha Code"]);
        expect(filterTools(list, { query: "web writing" }).map((x) => x.name)).toEqual(["Beta Write"]);
        expect(filterTools(list, { query: "nothing like this" })).toEqual([]);
    });

    test("filters by category", () => {
        expect(filterTools(list, { category: "Education and Research" }).map((x) => x.name)).toEqual(["Zeta Notes"]);
    });

    test("sorts by name and by free first without changing the input", () => {
        expect(filterTools(list, { sort: "name" }).map((x) => x.name)).toEqual(["alpha Code", "Beta Write", "Zeta Notes"]);
        expect(filterTools(list, { sort: "free" }).map((x) => x.name)).toEqual(["alpha Code", "Beta Write", "Zeta Notes"]);
        expect(list[0].name).toBe("Zeta Notes");
    });

    test("treats regex characters in the query as plain text", () => {
        expect(filterTools(list, { query: "$10" }).map((x) => x.name)).toEqual(["Zeta Notes"]);
        expect(() => filterTools(list, { query: "(.*[" })).not.toThrow();
    });
});
