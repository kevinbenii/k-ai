# K·AI

**One hub for every AI tool.** K·AI is a React web app that helps students and professionals find the right AI tool for studying, coding, business and writing, with a live, editable tool directory backed by a REST API.

[![ci](https://github.com/kevinbenii/k-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/kevinbenii/k-ai/actions/workflows/ci.yml)
[![deploy](https://github.com/kevinbenii/k-ai/actions/workflows/deploy.yml/badge.svg)](https://github.com/kevinbenii/k-ai/actions/workflows/deploy.yml)
![license](https://img.shields.io/badge/license-all%20rights%20reserved-lightgrey)

**Live demo:** https://kevinbenii.github.io/k-ai/

![K·AI home page](docs/screenshot.png)

## Features
- **AI directory with full CRUD.** Browse tools by category, open a details dialog, and add, edit or delete tools (with image upload). Data comes from an Express + MongoDB API hosted on Render.
- **Same validation on both sides.** The form checks the same rules as the server's Joi schema, so users get instant feedback and the API still rejects bad input.
- **12 pages, 39 reusable components.** Category pages, tool pages (Study, Code Fixer, Task, Write), Help with FAQ and contact form, and About.
- **Contact form** that sends without leaving the page (Web3Forms) with toast feedback.
- **Responsive, accessible UI.** Keyboard-closable dialogs, labelled forms, semantic landmarks.

## Tech stack
| Layer | Tools |
| --- | --- |
| Front end | React 19, React Router 7 (hash routing for GitHub Pages), Axios, React Hot Toast, Yet Another React Lightbox |
| API (separate service) | Node.js, Express, MongoDB/Mongoose, Joi validation, Multer uploads, hosted on Render |
| Quality | Jest + React Testing Library, ESLint, GitHub Actions CI, Dependabot |
| Hosting | GitHub Pages, deployed automatically from `main` |

## Architecture
```
Browser (React SPA on GitHub Pages)
   |  GET/POST/PUT/DELETE /api/tools  (JSON + multipart image upload)
   v
K·AI API (Express on Render) ---> MongoDB
```
The API address lives in `src/config.json`.

## Project layout
```
src/
  App.jsx           routes
  Layout.jsx        header, page, footer
  pages/            one folder per page
  components/       reusable UI (cards, dialogs, forms, tool list)
  lib/tools.js      shared validation and helpers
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
Node 22 is recommended. The free Render API sleeps when idle, so the first load of the directory can take up to a minute.

## Quality
- 16 automated tests (validation rules, safe links, error handling, tool list states, app smoke test), run on every push and pull request.
- Production bundle: about 134 KB of JavaScript (gzipped).
- CI also runs lint, a secret scan and a dependency audit. Production builds ship without source maps and with a Content Security Policy.

## Roadmap
- Make the "Try it" boxes on the tool pages call a real AI model.
- Search and sort in the directory.
- User accounts and a review queue for new tool submissions.
- Move from Create React App to Vite.

## Legal
- Code: all rights reserved, see [LICENSE](LICENSE).
- Privacy, disclaimer and third-party licenses: [LEGAL.md](LEGAL.md).
- Reporting a security issue: [SECURITY.md](SECURITY.md).
