# FinanceLab

A lightweight, interactive personal learning studio. No build step, server, API key, or additional subscription required for the static app.

## Run locally

Download or clone this repository, then open index.html in a browser. The application loads its lessons, styling and logic from the adjacent browser assets.

## Publish with GitHub Pages

In repository Settings → Pages, choose Deploy from a branch, select master and / (root), and save. Wait for GitHub to report the published URL. This repository is public: do not publish private information, copyrighted study pages or confidential material. If privacy is required, use local access or authenticated hosting instead.

## Add lessons

Edit lessons.js and append a unique lesson object using the existing schema. Include subject, title, description, objective, concepts with examples, formula and symbols, practical application, common mistake, flashcards and quiz. Quiz correct is a zero-based option index. The interactive field selects a simulator implemented in app.js; new types can be added there. Keep explanations original and distinguish hypothetical examples from real data.

Progress, bookmarks, theme and last lesson are saved locally in each browser, not synchronized across devices. This project does not contain a backend, login or automated ChatGPT ingestion. Future lesson updates can be committed from a connected coding workflow.

## Starter lessons

- Three ways to interpret interest rates
- Components of an interest rate

Deployment test 1.0

## Visual mathematics lesson template
Pre-algebra's original concise rules remain in `prealgebra.js`; the richer learning layer is in `math-visual-data.js`, rendered by `math-visual.js`. For future mathematics lessons, add an entry keyed by the stable lesson ID, then match each concept by its exact title. Each concept has feel (intuitive meaning), visual (diagram model), why (reason), traditional (prompt and worked explanation), real (realistic illustrative prompt and worked explanation), and remember (short memory cue). The existing concept body is the formal reference, and its example is the foundational example. Include three independent practice questions with level, prompt, hint and separately revealable answer. Diagram kinds: flow, table, bars, grid, numberline, tree, inequalities, plot. Extend diagram rendering when needed; use meaningful units, shared scales and accessible labels, not decoration. Keep quick reference mode concise; include real-world assumptions and avoid treating hypothetical finance scenarios as live data. Use stable IDs so existing bookmarks and completion records remain intact.
Cloudflare's `.assetsignore` is an explicit allowlist: add any new browser asset there and load scripts in dependency order in `index.html`.
