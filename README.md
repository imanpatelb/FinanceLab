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

## Mathematics prerequisite cross-check (December 2026)
The existing 13 Fearon chapter IDs are retained. New cards integrate original explanations for the prerequisite material in Kaufmann–Schwitters, College Algebra 8e, Chapter 0 (printed pp. 1–102); Kaufmann, College Algebra 3e, Chapter 1 (pp. 1–80); Blitzer, College Algebra Essentials 2e, Chapter P (pp. 1–82); and Gary Goldman, Pre-Algebra: A Practical Step-by-Step Approach 4e, Chapters 1–12. Coverage reviewed using extracted section text, objectives, summaries and relevant instructional passages; scan/OCR limitations mean this is not a certified line-by-line verification. No source PDFs, images, or copied exercise banks are included. Priorities distinguish core review material, bridge practice, enrichment and previews of later college-algebra topics. Suggested study order for the new material: chapters 1–2 (sets, number systems, exponent laws), 11 (roots and rational exponents), 3 and 6 (polynomials and factoring), 7–9 (rational expressions), 4 and 12 (equations and inequalities). Complex numbers are in Kaufmann's review and Blitzer's first main chapter. Learn them before the relevant material; full quadratics, systems, trig, long division and advanced probability may be deferred to their formal courses.

## Expanded foundations pass
Version 4.2 strengthens existing concepts with original worked procedures, additional examples and explicit error checks; includes optional square-root extraction, polygon/polyhedron and angle classifications, model comparison, graph reading, linear equation forms, and quadratic graphs. The prerequisite summaries and selected instructional pages were cross-checked in all four supplied books. This is a topic-level consolidation, not a reproduction of their pages or an exhaustive line-by-line verification; advanced previews remain optional until the relevant course. No copied exercise sets or illustrations are published.

## Edition 5: editorial mathematics library
The 13 stable topic IDs and all concept titles/content are retained for existing bookmarks, case notes and progress. Display names and groups are now thematic instead of book chapter numbers. The interface uses local UI sans, editorial serif, mathematical serif and monospace numerical fonts; no remote font or script dependency. Topic pages use a reading column, desktop concept index, mobile contents disclosure, persistent study/reference selection, restrained notes and distinct worked-example styling. Source references remain inside concept cards.
