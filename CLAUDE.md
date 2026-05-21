# CLAUDE.md — Random Motivational Quote

## Project Identity
**Product:** Random Motivational Quote
**Tagline:** One quote. Every refresh. No backend.
**Type:** Static single-page web app

---

## What This Project Does
A single HTML page that displays a randomly selected motivational quote every time the user loads or refreshes the page. All quotes are bundled in the frontend as a plain JavaScript array — there is no server, API, or database. A "New Quote" button lets the user cycle quotes without a full page reload.

---

## Tech Stack
| Layer | Technology |
|---|---|
| Markup | HTML5 — single `index.html` entry point |
| Styling | CSS3 (vanilla) — one `styles.css` file |
| Logic | Vanilla JavaScript ES2020+ — one `app.js` file |
| Quote data | Plain JS array — one `quotes.js` file |
| Build tool | None required |
| Hosting | Any static host or `file://` (GitHub Pages, Netlify, Vercel, S3, local disk) |

---

## Project Structure
```
/
├── index.html      # Only HTML file — imports quotes.js, app.js, styles.css
├── quotes.js       # Exports a single array: const quotes = [{ text, author }, ...]
├── app.js          # getRandomQuote(), displayQuote(), event listeners
├── styles.css      # All visual styling; uses CSS custom properties for colors
└── README.md       # How to run and deploy (one paragraph)
```

No subdirectories are required. Do not create a `src/` folder, a `dist/` folder, or a `node_modules/` directory unless a build step is explicitly added in a later phase.

---

## How to Run
**Local (no install):**
1. Clone or download the repository.
2. Open `index.html` directly in any modern browser — no server needed.

**Local dev server (optional, eliminates any ES module CORS edge cases):**
```
npx serve .
# or
python -m http.server 8080
```
Then open `http://localhost:8080`.

**Build:** None. The files in the repository root are the production artifact.

**Deploy to GitHub Pages:**
1. Push to a GitHub repository.
2. Go to Settings > Pages > Source: Deploy from branch `main`, folder `/`.
3. GitHub publishes `index.html` automatically — no CI step needed.

---

## Architecture Rules
- Zero runtime npm dependencies. Do not add a `package.json` unless a build tool is explicitly required.
- `quotes.js` is the single source of truth for all quote data. Never hardcode quotes inside `app.js` or `index.html`.
- `app.js` must not know about DOM structure beyond the IDs it targets. All element IDs live in `index.html`; `app.js` reads them by ID.
- `localStorage` access must be wrapped in `try/catch`. If unavailable, fall back silently to pure random selection.
- All colors must be declared as CSS custom properties in `:root` inside `styles.css`. No raw hex values in rules.
- No inline `onclick` attributes anywhere in `index.html`. All event listeners are attached in `app.js` via `addEventListener`.

---

## Design System Rules
- Full-viewport centered layout — quote block is the only content on screen.
- Quote text minimum size: `1.5rem` desktop / `1.2rem` mobile (use a media query at `max-width: 600px`).
- Author credit: same font family, smaller size (e.g., `1rem`), lighter weight or muted color.
- High contrast text — must meet WCAG AA (4.5:1 ratio minimum).
- CSS custom properties to define:
  - `--color-bg` — page background
  - `--color-text` — quote text
  - `--color-author` — author credit (muted variant of `--color-text`)
  - `--color-accent` — button and decorative elements
- TBD: final color values and font choice — confirm before starting Phase 2 (see PRD Open Questions).

---

## Code Quality Rules
- Use `const` and `let` only. `var` is prohibited.
- Validate every `document.getElementById()` call. If the element is `null`, log a descriptive error and return early rather than throwing.
- Functions must be small and single-purpose: `getRandomQuote()` only picks a quote; `displayQuote()` only updates the DOM.
- No `document.write()`.
- No user-identifiable data may be stored in `localStorage` or cookies. The only permitted `localStorage` key is `lastQuoteIndex` (stores a single integer).
- HTML must pass W3C validation before Phase 3 is considered complete.

---

## Quote Data Rules
- Every entry in `quotes.js` must have both `text` (non-empty string) and `author` (non-empty string).
- Do not fabricate or misattribute authors. Use "Unknown" if the original author cannot be confirmed.
- Minimum 30 entries at launch.
- To add quotes: edit `quotes.js` only — no other file needs to change.

---

## Current Build Status
**Phase 1:** Ready to begin — HTML skeleton, quote array, random selection logic
**Phase 2:** Not yet started — styling and responsive layout
**Phase 3:** Not yet started — polish, cross-browser test, deploy

Work through phases in PRD Section 13 sequentially. Do not begin Phase 2 styling until Phase 1 produces a working (unstyled) quote on page load.

---

## Asking for Clarification
If a step has multiple valid approaches, state the two options and your recommendation before writing code. In particular, confirm the following before starting Phase 2:
- Default color scheme (dark background or light background?)
- Font choice (system fonts or a single inline Google Font?)
