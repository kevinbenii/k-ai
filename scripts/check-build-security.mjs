// Fails the build if the public site would ship something it shouldn't.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../build/", import.meta.url).pathname;
const problems = [];

const walk = (dir) => readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
});
const files = walk(root);

// No source maps
for (const file of files) {
    if (file.endsWith(".map")) problems.push(`source map shipped: ${file.replace(root, "")}`);
}

// CSP present and no inline scripts
const html = readFileSync(join(root, "index.html"), "utf8");
if (!html.includes('http-equiv="Content-Security-Policy"')) problems.push("index.html has no Content Security Policy");
if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) problems.push("index.html has an inline script (blocked by the CSP)");
if (/unsafe-inline|unsafe-eval/.test(html)) problems.push("the CSP allows unsafe-inline or unsafe-eval");
if (/<style[\s>]/i.test(html)) problems.push("index.html has an inline <style> (blocked by style-src 'self')");

// No obvious secrets in built JS/HTML
const secretPatterns = [
    /sk-[A-Za-z0-9_-]{20,}/,            // LLM API keys
    /mongodb(\+srv)?:\/\/[^"'\s]+@/,    // database connection strings
    /AKIA[0-9A-Z]{16}/,                 // AWS keys
    /-----BEGIN [A-Z ]*PRIVATE KEY-----/
];
for (const file of files.filter((f) => /\.(js|html|json|txt)$/.test(f))) {
    const text = readFileSync(file, "utf8");
    for (const pattern of secretPatterns) {
        if (pattern.test(text)) problems.push(`possible secret in ${file.replace(root, "")}`);
    }
}

if (problems.length) {
    console.error("Build security check failed:\n- " + problems.join("\n- "));
    process.exit(1);
}
console.log(`Build security check passed (${files.length} files).`);
