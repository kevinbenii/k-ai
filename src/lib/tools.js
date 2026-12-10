// Shared helpers for the AI tool directory (used by the form, list and tests)

// Categories (same as the server)
export const categories = [
    "Education and Research",
    "Coding and Technology",
    "Business and Productivity",
    "Writing and Creativity"
];

// Category page for each category (used when a tool has no link of its own)
const categoryPages = {
    "Education and Research": "/education",
    "Coding and Technology": "/coding",
    "Business and Productivity": "/business",
    "Writing and Creativity": "/writing"
};

// Check the form (same rules as the server's Joi validation)
export const checkTool = (form, imageNeeded) => {
    const name = (form.name || "").trim();
    const description = (form.description || "").trim();
    const price = (form.price || "").trim();
    const platform = (form.platform || "").trim();

    if (name.length < 2 || name.length > 30) return "Name must be 2 to 30 characters.";
    if (!categories.includes(form.category)) return "Please choose a category.";
    if (description.length < 5 || description.length > 120) return "Description must be 5 to 120 characters.";
    if (price.length < 2 || price.length > 30) return "Price must be 2 to 30 characters.";
    if (platform.length < 2 || platform.length > 30) return "Platform must be 2 to 30 characters.";
    if (imageNeeded && !form.img) return "Please choose an image for the tool.";
    if (form.img && form.img.type && !form.img.type.startsWith("image/")) return "The image must be a picture file.";
    if (form.img && form.img.size > 5 * 1024 * 1024) return "The image must be 5 MB or smaller.";
    return "";
};

// Only follow links that stay inside K·AI (data from the server is not trusted)
export const safeToolLink = (tool) => {
    const link = tool && typeof tool.link === "string" ? tool.link : "";
    if (/^\/[a-z0-9/-]*$/i.test(link) && !link.startsWith("//")) {
        return link;
    }
    return (tool && categoryPages[tool.category]) || "/directory";
};

// Turn any server error into a short plain message
export const errorMessage = (error, fallback) => {
    const data = error && error.response ? error.response.data : null;
    if (typeof data === "string" && data.trim() && data.length <= 200 && !/<[a-z!]/i.test(data)) {
        return data.trim();
    }
    return fallback;
};

// Search, category filter and sort for the directory list.
// query: matched (case-insensitive, every word) against name, description, category, platform and price.
// sort: "featured" (server order), "name" (A to Z) or "free" (free and freemium tools first).
export const sortOptions = [
    ["featured", "Featured"],
    ["name", "Name (A to Z)"],
    ["free", "Free first"]
];

const isFree = (tool) => /^\s*free/i.test(String(tool.price || ""));

export const filterTools = (tools, { query = "", category = "", sort = "featured" } = {}) => {
    const words = String(query).toLowerCase().slice(0, 80).split(/\s+/).filter(Boolean);
    let shown = tools.filter((tool) => {
        if (category && tool.category !== category) return false;
        if (words.length === 0) return true;
        const text = [tool.name, tool.description, tool.category, tool.platform, tool.price]
            .map((v) => String(v || "")).join(" ").toLowerCase();
        return words.every((w) => text.includes(w));
    });
    if (sort === "name") {
        shown = [...shown].sort((a, b) => String(a.name).localeCompare(String(b.name), "en", { sensitivity: "base" }));
    } else if (sort === "free") {
        // Stable sort keeps the featured order inside each group
        shown = [...shown].sort((a, b) => Number(isFree(b)) - Number(isFree(a)));
    }
    return shown;
};
