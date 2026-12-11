// @vitest-environment node
import { policy, addSecurityMeta } from "./csp.mjs";

test("the policy is strict and only allows Anthropic as an outside host", () => {
    expect(policy).toMatch(/default-src 'none'/);
    expect(policy).toMatch(/script-src 'self'(;|$)/);
    expect(policy).toMatch(/style-src 'self'(;|$)/);
    expect(policy).toMatch(/connect-src https:\/\/api\.anthropic\.com(;|$)/);
    expect(policy).not.toMatch(/unsafe-inline|unsafe-eval|\*/);
});

test("the policy goes right after the charset tag, once", () => {
    const html = '<head>\n    <meta charset="utf-8" />\n    <title>x</title></head>';
    const out = addSecurityMeta(html);
    expect(out.indexOf("charset")).toBeLessThan(out.indexOf("Content-Security-Policy"));
    expect(addSecurityMeta(out)).toBe(out);
});
