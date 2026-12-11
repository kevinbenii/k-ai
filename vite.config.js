import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { securityMeta } from "./scripts/csp.mjs";

// GitHub Pages serves the site from /k-ai/
export default defineConfig({
    base: "/k-ai/",
    plugins: [react(), securityMeta()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    build: {
        outDir: "build",
        sourcemap: false,
        assetsInlineLimit: 0,   // keep fonts and images as files, never inline data
        chunkSizeWarningLimit: 600
    },
    test: {
        environment: "jsdom",
        globals: true,
        setupFiles: ["./src/setupTests.js"],
        include: ["src/**/*.test.{js,jsx}", "scripts/**/*.test.js"],
        css: false
    }
});
