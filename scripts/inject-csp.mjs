// Adds a strict Content Security Policy to the built site (build only, so local dev keeps working).
// K·AI has no server: the only outside host is Anthropic, used only in Claude mode with the visitor's own key.
import { readFileSync, writeFileSync } from "node:fs";

const config = JSON.parse(readFileSync(new URL("../src/config.json", import.meta.url), "utf8"));
const origin = (url) => new URL(url).origin;

export const policy = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src ${origin(config.aiUrl)}`,
    "manifest-src 'self'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'"
].join("; ");

const file = new URL("../build/index.html", import.meta.url);
let html = readFileSync(file, "utf8");
if (!html.includes("Content-Security-Policy")) {
    const tags = `<meta http-equiv="Content-Security-Policy" content="${policy}"><meta name="referrer" content="strict-origin-when-cross-origin">`;
    html = /<meta charset="utf-8"\/?>/i.test(html)
        ? html.replace(/(<meta charset="utf-8"\/?>)/i, `$1${tags}`)
        : html.replace("<head>", `<head>${tags}`);
    writeFileSync(file, html);
}
console.log("CSP added to build/index.html");
