# K·AI

**One hub for every AI tool.** K·AI is a React web app that helps students and professionals find the right AI tool for studying, coding, business and writing. Four built-in tools run on Claude, and a live, editable tool directory is backed by a REST API.

[![ci](https://github.com/kevinbenii/k-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/kevinbenii/k-ai/actions/workflows/ci.yml)
[![deploy](https://github.com/kevinbenii/k-ai/actions/workflows/deploy.yml/badge.svg)](https://github.com/kevinbenii/k-ai/actions/workflows/deploy.yml)
![license](https://img.shields.io/badge/license-all%20rights%20reserved-lightgrey)

**Live demo:** https://kevinbenii.github.io/k-ai/

![K·AI home page](docs/screenshot.png)

![Study tool with a sample result](docs/ai-tool-screenshot.png)

## Features
- **Four working AI tools, powered by Claude.** Study (notes to study guide), Code Fixer (find and fix bugs), Task (weekly plan) and Write (drafts and edits). Visitors bring their own Anthropic API key, which stays in their browser, or press **See a sample** to try it with no key. Answers come back as schema-checked JSON and are shown as plain text.
- **AI directory with full CRUD.** Search as you type, filter by category, sort by name or free-first, open a details dialog, and add, edit or delete tools (with image upload). Data comes from an Express + MongoDB API hosted on Render.
- **Same validation on both sides.** The form checks the same rules as the server's Joi schema, so users get instant feedback and the API still rejects bad input.
- **12 pages, 39 reusable components.** Category pages, tool pages, Help with FAQ and contact form, and About.
- **Contact form** that sends without leaving the page (Web3Forms) with toast feedback.
- **Responsive, accessible UI.** Keyboard-closable dialogs, labelled forms, semantic landmarks.

## Tech stack
| Layer | Tools |
| --- | --- |
| AI | Claude (`claude-opus-5-5`) through the official Anthropic TypeScript/JavaScript SDK, structured JSON output, loaded only when a tool runs |
| Front end | React 19, React Router 7 (hash routing for GitHub Pages), Axios, React Hot Toast, Yet Another React Lightbox |
| API (separate service) | Node.js, Express, MongoDB/Mongoose, Joi validation, Multer uploads, hosted on Render |
| Quality | Jest + React Testing Library, ESLint, GitHub Actions CI, Dependabot |
| Hosting | GitHub Pages, deployed automatically from `main` |

## Architecture
```
Browser (React SPA on GitHub Pages)
   |-- GET/POST/PUT/DELETE /api/tools (JSON + image upload) --> K·AI API (Express on Render) --> MongoDB
   '-- POST /v1/messages with the visitor's own key ----------> Anthropic API (Claude)
```
Service addresses live in `src/config.json`. Each tool's instructions and sample answer live in `src/lib/aiTools.js`; the request, key handling and answer checks are in `src/lib/ai.js`.

## Project layout
```
src/
  App.jsx           routes
  Layout.jsx        header, page, footer
  pages/            one folder per page
  components/       reusable UI (cards, dialogs, forms, tool list)
  lib/tools.js      shared validation and helpers
  lib/ai.js         Claude request, key storage, answer checks
  lib/aiTools.js    the four AI tools' instructions and samples
  config.json       API and service addresses
scripts/            build-time Content Security Policy and build checks
public/             static assets
```

## Run locally
```bash
npm ci
npm start        # http://localhost:3000/k-ai
npm test         # unit and component tests
npm run build    # production build in build/
```
Node 22 is recommended. To try the AI tools locally, open a tool page, press **Add key** and paste an Anthropic API key from the [Claude Console](https://platform.claude.com). The free Render API sleeps when idle, so the first load of the directory can take up to a minute.

## Quality
- 41 automated tests (AI request shape, key storage, answer checks, AI box behaviour, validation rules, safe links, tool list states, directory search and sort, app smoke test), run on every push and pull request.
- Production bundle: about 139 KB of JavaScript (gzipped); the 96 KB AI SDK chunk loads only when someone presses Generate.
- CI also runs lint, a secret scan and a dependency audit. Production builds ship without source maps and with a Content Security Policy.

## Roadmap
- File upload (PDF, images) for the AI tools.
- A hosted option so visitors can try the tools without their own key.
- User accounts and a review queue for new tool submissions.
- Move from Create React App to Vite.

## Legal
- Code: all rights reserved, see [LICENSE](LICENSE).
- Privacy, disclaimer and third-party licenses: [LEGAL.md](LEGAL.md).
- Reporting a security issue: [SECURITY.md](SECURITY.md).
