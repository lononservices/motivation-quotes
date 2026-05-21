# Random Motivational Quote — Product Requirements Document

**Version:** 0.1 Draft
**Date:** 2026-05-20
**Classification:** Draft

---

## 1. Executive Overview
Random Motivational Quote is a single-page, purely frontend web app that displays one randomly selected motivational quote every time the user loads or refreshes the page. It targets anyone who wants a quick moment of inspiration without signing in, installing anything, or waiting on a server. All quotes are bundled in the frontend — there is no backend.

---

## 2. Problem Statement
### 2.1 Key Pain Points
- Most quote apps require an account, an API key, or a backend service to function.
- Loading a motivational quote should be instant — network round-trips and rate-limited APIs get in the way.
- Heavy quote apps distract users with social features, ads, and notifications instead of delivering the quote and getting out of the way.

---

## 3. Solution Overview
### 3.1 Core Approach
A single HTML page with an embedded JavaScript quote array. On every page load the app picks a random entry from the array and renders the quote text and author. No server, no database, no login.

### 3.2 Competitive Landscape
| Competitor / Alternative | Category | How This App Differentiates |
|---|---|---|
| BrainyQuote.com | Quote website | No ads, no navigation clutter, instant load |
| ZenQuotes API | REST API | Zero network dependency — works fully offline |
| Quotable.io | REST API | No rate limits, no API key, no backend required |
| Browser new-tab extensions | Extension | No install required — just open a URL |

---

## 4. Target Users
### 4.1 Primary Users
Any individual who wants a quick motivational quote — e.g., someone starting their workday, a student looking for focus, or a developer dropping the page onto a personal site.

### 4.2 Secondary Users
None for MVP.

### 4.3 Future Audience Expansion
Developers who want to embed the widget in another page; teams who want a shared "quote of the refresh" on an internal dashboard.

---

## 5. Goals
- Render a random, non-repeating-on-consecutive-refreshes quote in under 100 ms with no network calls after initial page load.
- Require zero user input to see a quote — the quote appears on load.
- Be fully functional when served from the filesystem (`file://`) or any static host.
- Ship a curated list of at least 30 quotes at launch.

---

## 6. Core Features
### 6.1 Random Quote Display
- Select a random quote from the bundled array on every page load.
- Avoid showing the same quote twice in a row (use `localStorage` to remember the last-shown index).
- Display quote text and attribution (author name).

### 6.2 Quote Data Store
- All quotes stored as a plain JavaScript array of objects: `{ text: string, author: string }`.
- Minimum 30 quotes at launch; array is easy to extend by editing one file.

### 6.3 Minimal UI
- Full-viewport centered layout.
- Large, readable quote text; smaller author credit below.
- Optional "New Quote" button to pick another random quote without refreshing the page.
- No navigation, no header, no footer beyond the quote block.

### 6.4 Static Deployment
- The entire app is one `index.html` file (or `index.html` + co-located assets).
- Can be opened directly from disk or deployed to any static host (GitHub Pages, Netlify, Vercel, S3, etc.) without build steps.

---

## 7. Scope
### In Scope (MVP)
- Single `index.html` page with embedded or co-located CSS and JS.
- Bundled quote array (30+ entries).
- Random selection with last-shown deduplication via `localStorage`.
- "New Quote" button for in-page refresh.
- Responsive layout that works on mobile and desktop.

### Out of Scope
- Backend, API, or database of any kind.
- User accounts or favorites.
- Social sharing buttons.
- Quote search or filtering.
- Categories or tags.
- Animations beyond a simple CSS fade-in (optional).
- Internationalization / multi-language support.
- Dark/light mode toggle.

---

## 8. User Journey and App Flow
### 8.1 Onboarding / First Use
1. User opens the URL (or `index.html` from disk).
2. A random quote is immediately visible — no interaction required.
3. User reads the quote. Done.

Target: under 2 seconds to first visible quote on a cold cache, under 100 ms thereafter.

### 8.2 Core Usage Loop
- User opens or refreshes the page → new random quote appears.
- Alternatively, user clicks "New Quote" button → quote swaps in-place without a page reload.

---

## 9. Technical Architecture
### 9.1 Recommended Tech Stack
| Layer | Technology | Purpose |
|---|---|---|
| Markup | HTML5 | Single `index.html` entry point |
| Styling | CSS3 (vanilla) | Layout, typography, optional fade transition |
| Logic | Vanilla JavaScript (ES2020+) | Random selection, localStorage dedup, DOM update |
| Quote data | JS array literal (in `quotes.js`) | Bundled data store — no network needed |
| Build | None required | File can be used as-is |
| Optional build | Vite (zero-config) | Only if bundling or TypeScript is desired in future |
| Hosting | Any static host or `file://` | GitHub Pages, Netlify, Vercel, S3, local disk |

### 9.2 Key Integrations
- None. The app is entirely self-contained.

### 9.3 Architecture Principles
- Zero runtime dependencies — no npm packages required to run the app.
- No build step required for the shipped artifact.
- `localStorage` is the only browser API used beyond the DOM; degrade gracefully if unavailable.
- All quote data lives in one place (`quotes.js` or an inline array) — one edit adds a quote.
- The page must function correctly with JavaScript disabled except for the quote display itself (static fallback is acceptable).

---

## 10. Security and Access
### 10.1 Role-Based Access Control
- All users are anonymous; there are no roles.

### 10.2 Authentication
- None.

### 10.3 Data Security
- No user data is collected or transmitted.
- `localStorage` stores only the last-shown quote index (a single integer). No PII.

---

## 11. Design System
### 11.1 Color Palette
| Color Name | Hex | Usage |
|---|---|---|
| Background | TBD — see Open Questions | Page background |
| Quote Text | TBD — see Open Questions | Primary text |
| Author Text | TBD — see Open Questions | Secondary / muted text |
| Accent | TBD — see Open Questions | Button, decorative quote marks |

### 11.2 Typography
- Quote text: System serif stack (Georgia, "Times New Roman", serif) or a Google Font loaded inline — TBD.
- Author credit: System sans-serif stack, smaller size, lighter weight.
- Minimum quote font size: 1.5 rem on desktop, 1.2 rem on mobile.

### 11.3 Design Principles
- Generous whitespace — the quote is the only thing on screen.
- High contrast text for accessibility (WCAG AA minimum).
- No images, icons, or decoration that compete with the quote text.
- Fully responsive from 320 px viewport width upward.

---

## 13. MVP Development Phases
### Phase 1: Skeleton and Quote Engine
- Create `index.html` with semantic HTML structure (quote block, author line, button).
- Create `quotes.js` with 30+ hardcoded quote objects.
- Implement `getRandomQuote()` with `localStorage`-based deduplication.
- Wire button click and page-load events.

### Phase 2: Styling
- Write CSS for full-viewport centered layout.
- Apply typography choices.
- Add CSS fade-in transition on quote change.
- Verify responsive behavior at 320 px, 768 px, 1280 px.

### Phase 3: Polish and Deploy
- Cross-browser smoke test (Chrome, Firefox, Safari, Edge).
- Validate HTML (W3C validator).
- Write a one-paragraph `README` with "how to run" instructions.
- Deploy to chosen static host and confirm live URL works.

---

## 14. First Task
1. Create `index.html` with a `<figure>` containing `<blockquote id="quote-text">` and `<figcaption id="quote-author">`.
2. Create `quotes.js` with an exported array of at least 30 `{ text, author }` objects.
3. Create `app.js` with `getRandomQuote(quotes)` that reads/writes `localStorage` key `lastQuoteIndex` to avoid immediate repeats, and a `displayQuote()` function that writes to the DOM.
4. Call `displayQuote()` on `DOMContentLoaded` and on "New Quote" button click.
5. Open `index.html` from disk and confirm a quote renders.

**Success Criteria:** Opening `index.html` from the local filesystem in any modern browser immediately displays a quote and author; clicking "New Quote" displays a different quote without a page reload.

---

## 15. Development Guidelines
### Required Practices
1. Keep the entire runnable app in three files or fewer: `index.html`, `quotes.js`, `app.js` (CSS may be inline or a fourth file).
2. Use `const` and `let` only — no `var`.
3. Handle `localStorage` access inside a `try/catch` to support private-browsing environments.
4. Validate all DOM element selectors — log a clear error if an element is missing rather than throwing silently.
5. Keep quotes attributed accurately — do not fabricate author names.

### Prohibited Practices
1. No backend code, server, or API calls of any kind.
2. No npm runtime dependencies in the shipped artifact.
3. No inline `onclick` attributes — attach all event listeners via `addEventListener`.
4. No `document.write()`.
5. Do not store any user-identifiable information in `localStorage` or cookies.

---

## 16. Scalability and Future Considerations
### Architecture Requirements
- The quote array must be in its own file (`quotes.js`) so it can be replaced or extended without touching display logic.
- CSS must use custom properties (variables) for all colors so a theme can be swapped in one block.

### Post-MVP Roadmap
- Dark/light mode toggle.
- Category filtering (e.g., perseverance, creativity, leadership).
- Copy-to-clipboard button.
- Social share (Twitter/X card with quote text).
- Optional: convert to a Vite + TypeScript project if the quote list grows large enough to warrant a build step.

---

## 17. Success Criteria
- A user can open the page and read a motivational quote within 2 seconds on a standard connection, with zero required interaction.
- The same quote does not appear on two consecutive loads or button clicks.
- The page scores 90+ on Lighthouse Performance and Accessibility with no build tooling.

---

## 18. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Quote copyright concerns | Low | Medium | Use public-domain quotes or clearly attributed widely-known sayings |
| localStorage unavailable (private mode) | Medium | Low | Wrap in try/catch; fall back to pure random selection |
| Very small quote pool causes frequent repeats | Low | Low | Ship 30+ quotes; dedup last-shown index only |

---

## 19. Open Questions
- Color palette not specified — should the background be dark or light by default?
- Font choice not specified — system fonts or a single Google Font loaded inline?
- Should the "New Quote" button be present in MVP, or is browser refresh sufficient?
- Preferred static host for deployment (GitHub Pages, Netlify, Vercel, other, none)?
- Should the quote list be curated manually or seeded from a public-domain source?
- No non-goals were explicitly stated beyond "no backend" — the Out of Scope list in Section 7 is assumed.

---

## Appendix A: Glossary
| Term | Definition |
|---|---|
| Quote object | A plain JS object with shape `{ text: string, author: string }` |
| Static host | A file server that delivers HTML/CSS/JS with no server-side execution |
| Deduplication | Preventing the same quote from appearing on two consecutive selections |
| `localStorage` | Browser key-value store persisted across sessions, scoped to the origin |
