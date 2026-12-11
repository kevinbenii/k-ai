import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default [
    { ignores: ["build/**", "node_modules/**"] },
    js.configs.recommended,
    {
        files: ["**/*.{js,jsx}"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: { ...globals.browser },
            parserOptions: { ecmaFeatures: { jsx: true } }
        },
        plugins: { "react-hooks": reactHooks, "react-refresh": reactRefresh },
        rules: {
            ...reactHooks.configs.recommended.rules,
            "no-unused-vars": ["error", { argsIgnorePattern: "^_" }]
        }
    },
    { files: ["scripts/**", "*.config.js"], languageOptions: { globals: { ...globals.node } } },
    { files: ["**/*.test.{js,jsx}", "src/setupTests.js"], languageOptions: { globals: { ...globals.node, ...globals.vitest } } }
];
