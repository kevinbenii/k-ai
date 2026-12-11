// The Content Security Policy for the built site. K·AI has no server: the only outside host is
// Anthropic, used only in Claude mode with the visitor's own key.
import { readFileSync } from "node:fs";

const config = JSON.parse(readFileSync(new URL("../src/config.json", import.meta.url), "utf8"));

export const policy = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src ${new URL(config.aiUrl).origin}`,
    "manifest-src 'self'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'"
].join("; ");

// Vite plugin: add the policy and a referrer policy right after <meta charset>, at build time only
// (the dev server injects inline styles, so local dev runs without it).
export const securityTags = `<meta http-equiv="Content-Security-Policy" content="${policy}" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />`;

export const addSecurityMeta = (html) => {
    if (html.includes("Content-Security-Policy")) return html;
    const charset = /<meta charset="utf-8"\s*\/?>/i;
    if (!charset.test(html)) throw new Error("index.html needs <meta charset=\"utf-8\">");
    return html.replace(charset, (tag) => `${tag}\n    ${securityTags}`);
};

export const securityMeta = () => ({
    name: "security-meta",
    apply: "build",
    transformIndexHtml: { order: "post", handler: addSecurityMeta }
});
