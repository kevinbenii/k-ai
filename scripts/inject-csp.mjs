// Adds a Content Security Policy to the built site (build only, so local dev keeps working).
import { readFileSync, writeFileSync } from "node:fs";

const config = JSON.parse(readFileSync(new URL("../src/config.json", import.meta.url), "utf8"));
const origin = (url) => new URL(url).origin;
const api = origin(config.apiUrl);

const policy = [
    "default-src 'self'",
    "script-src 'self'",
    // Toasts and the lightbox set inline styles
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: ${api}`,
    `connect-src 'self' ${api} ${origin(config.contactUrl)} ${origin(config.aiUrl)}`,
    `frame-src ${config.videoHosts.map(origin).join(" ")}`,
    "font-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'"
].join("; ");

const file = new URL("../build/index.html", import.meta.url);
let html = readFileSync(file, "utf8");
if (!html.includes("Content-Security-Policy")) {
    const tags = `<meta http-equiv="Content-Security-Policy" content="${policy}"><meta name="referrer" content="strict-origin-when-cross-origin">`;
    // Right after the charset tag, or at the start of <head>
    html = /<meta charset="utf-8"\/?>/i.test(html)
        ? html.replace(/(<meta charset="utf-8"\/?>)/i, `$1${tags}`)
        : html.replace("<head>", `<head>${tags}`);
    writeFileSync(file, html);
}
console.log("CSP added to build/index.html");
