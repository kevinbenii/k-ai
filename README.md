# K·AI

**An answer engine for choosing AI tools.** Ask a question such as *"Which tools can translate or transcribe Twi?"* or *"Compare Otter vs Whisper"* and K·AI returns a short brief: a bottom line, key points, a decision matrix, watch-outs and follow-up questions. Every claim is numbered back to a hand-checked catalog card and the tool's official site.

**Nyansa** (Akan for *wisdom*) is the built-in assistant: talk or type, and it answers like an advisor, with every claim cited.

It works with no key, no sign-up and no server: retrieval and answer writing run in the browser. Visitors who bring their own Anthropic API key can switch on **Claude mode**, where Claude writes the brief from the same numbered sources and any claim without a valid source is dropped.

[![ci](https://github.com/kevinbenii/k-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/kevinbenii/k-ai/actions/workflows/ci.yml)
[![deploy](https://github.com/kevinbenii/k-ai/actions/workflows/deploy.yml/badge.svg)](https://github.com/kevinbenii/k-ai/actions/workflows/deploy.yml)
![license](https://img.shields.io/badge/license-all%20rights%20reserved-lightgrey)

**Live demo:** https://kevinbenii.github.io/k-ai/

![K·AI home: hero with the ask box and quick asks](docs/home.webp)

![Nyansa, the voice assistant, answering with cited sources and a shortlist](docs/assistant.webp)

![A brief with numbered citations, decision matrix and receipts](docs/brief.webp)

## What makes it different
- **Nyansa, an always-ready assistant.** A conversational desk with voice in (browser speech recognition) and spoken replies, a greeting that fits the time of day, starter questions, session memory, follow-ups like "which of these are free?", and `Ctrl/Cmd + K` to focus. It learns your lens from plain words ("I'm a developer") and every answer carries numbered source chips, a shortlist and a link to the full brief. With Claude mode on, the reply streams in word by word and the checked, cited answer replaces it when it finishes.
- **Briefs, not chat.** Answers follow a consulting-style format (bottom line, key points, decision matrix, watch-outs, keep digging) instead of a wall of text. **Copy link** shares a brief: the link re-runs the question in the reader's browser.
- **Receipts for every claim.** Citation chips link each sentence to its source card; hovering a chip highlights the receipt.
- **Lenses.** Student, Builder, Analyst or Strategist reorder results for the reader's goal (free first, APIs and open source, data tools, team cost and risk). A lens never hides a tool.
- **Follow-ups that remember.** "Which of these are free?" or "compare the top two" works on the previous answer.
- **Field guides** from real problems: hurricane readiness, home care scheduling, small online stores, Twi and English, sales practice and CIS coursework, each linked to a related portfolio project.
- **A real home page.** Hero with stat callouts, a section introducing Nyansa, the pipeline, the four lenses, field guides, the live benchmark and an FAQ; `/ask` is a focused command page and a pill search sits in the header.
- **Mono look.** Black and white with light geometric Outfit headings, outlined pill buttons and generative wireframe "contour orbs" drawn live on canvas (original code, no image assets). Everything is self-hosted (no external fonts or CDNs), and animation stops for reduced-motion users and when offscreen.
- **Auditable.** The Method page explains the pipeline and runs the benchmark live in the browser.

## Results
Benchmark of 75 questions with known good answers (`src/data/evalset.js`), scored by `src/lib/evaluate.js` and enforced in CI:

| Set | Questions | Top-1 | Top-3 | MRR |
| --- | --- | --- | --- | --- |
| Core (task wording) | 40 | 97.5% | 100% | 0.988 |
| Hard (everyday wording that avoids catalog words) | 15 | 100% | 100% | 1.00 |
| Holdout (everyday wording, written before the 2026-12-11 tuning pass) | 10 | 100% | 100% | 1.00 |
| Holdout v2 (written before the 2026-12-16 privacy pass, never tuned on) | 10 | 60% | 80% | 0.75 |

An everyday-vocabulary layer in the query parser ("crashing" means debugging, "on my machine" means local) lifted the hard set from 60% to 86.7% top-1. Because that layer was tuned while looking at the hard set, a fresh holdout set was written first and measured before and after: 60% to 90% top-1, 70% to 100% top-3. A second pass (privacy and local wording: "cloud", "chatting", and reading "machine learning" as one phrase so it no longer counts as "my machine") took the hard set to 100% top-1 and the first holdout to 100%. Holdout v2 was written before that pass and did not move (60% top-1, 80% top-3): the misses are new wording such as "no wifi", "without uploading it" and "flashcards", which is the case for embeddings or query rewriting. All 75 questions score in about 5 ms in a browser.

- 43 tools across 12 categories, each with an official link, pricing model, platforms, API and offline flags, and a watch-out.
- 100% of claims in local briefs cite a source (checked by tests for every answer type).
- 54 automated tests; first load is about 130 KB of gzipped JS and CSS, and the 96 KB Anthropic SDK chunk loads only in Claude mode.

## How it works
```
question ─► parse ─► retrieve ─► lens ─► compose brief ─► (optional) Claude rewrite
            names,   BM25 over   re-rank   bottom line,      same numbered sources,
            intent,  catalog     for the   points, matrix,   uncited claims dropped
            limits   cards       reader    watch-outs
```
| Step | Code |
| --- | --- |
| Catalog (the grounded source) | `src/data/catalog.js` |
| Question parsing, BM25 search, lenses, similar tools | `src/lib/search.js` |
| Brief composer (local, no model) | `src/lib/answer.js` |
| Claude mode: prompt, schema, grounding check, key storage | `src/lib/ai.js` |
| Benchmark | `src/data/evalset.js`, `src/lib/evaluate.js` |
| App shell and routes | `src/app/` |
| Nyansa assistant: intents, replies, session memory, voice hooks | `src/features/assistant/` |
| Features: ask box and lenses, brief view, catalog card, Claude key panel | `src/features/` |
| Shared UI (button, section, icons, brand, header search, contour orb art) | `src/components/` |
| Pages | `src/pages/` (Home and its sections in `home/`, Assistant, Ask, Brief, Catalog, Tool, Compare, Method) |
| Design | `src/styles/` (tokens, layout, components, pages) on the shared kb design system (`src/kb/`) |

## Tech stack
| Layer | Tools |
| --- | --- |
| Front end | React 19, React Router 7 (hash routing for GitHub Pages) |
| Voice | Web Speech API (speech recognition and speech synthesis built into the browser), with typed input as the fallback |
| Type | Outfit (headings) and Inter (body), self-hosted variable fonts |
| Search | Hand-written BM25 with field weights, synonyms and light stemming (no dependencies) |
| AI (optional) | Claude (`claude-opus-5-5`) through the official Anthropic SDK, structured JSON output, visitor's own key |
| Build | Vite 8 |
| Quality | Vitest + React Testing Library, ESLint 10, GitHub Actions CI, Dependabot |
| Hosting | GitHub Pages, deployed automatically from `main` |

## Run locally
```bash
npm ci
npm run dev      # http://localhost:5173/k-ai/
npm test         # unit, benchmark and page tests
npm run build    # production build in build/
```
Node 22 is recommended. To try Claude mode, press **Local mode** in the header and paste an Anthropic API key from the [Claude Console](https://platform.claude.com).

## Security and privacy
- Strict Content Security Policy added at build: no inline scripts or styles, and the only outside host is `api.anthropic.com`.
- No accounts, cookies, analytics or backend. Questions and the Nyansa conversation stay in the tab's session storage.
- Voice is optional. Speech recognition is done by the browser itself; K·AI never receives audio.
- The API key stays in the browser (session storage unless the visitor opts in) and is sent only to Anthropic.
- Model output is parsed against a JSON schema, clamped, shown as plain text, and every claim must cite a real source.
- CI runs lint, tests, a build check (no source maps, no inline code, no secrets), a secret scan and a dependency audit.

## Roadmap
- Nyansa: a hands-free wake word (streamed Claude replies shipped in PR #15).
- Embedding search or Claude query rewriting for wording the vocabulary layer still misses (privacy and "on my machine" questions rank the right tool third).
- A review workflow so the catalog can be updated without a code change.

## Legal
- Code: all rights reserved, see [LICENSE](LICENSE).
- Privacy, disclaimer and third-party licenses: [LEGAL.md](LEGAL.md).
- Reporting a security issue: [SECURITY.md](SECURITY.md).
