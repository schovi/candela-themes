# Site and editor

`app/` is the public site at `candela.ink`: Vite, React and TypeScript, fully static. It imports `themes/candela-themes.json` at build time through `app/src/themes.ts`. Hosting settings are in [`README.md`](../README.md), "Publishing the explorer".

| Page | Entry | What |
|---|---|---|
| `/` | `home.entry.tsx`, `Home.tsx` | Pitch and theme index. Also screenshot mode |
| `/themes` | `themes.entry.tsx`, `Gallery.tsx` | Filterable gallery. `/themes#<id>` links to one theme |
| `/editor` | `editor.entry.tsx`, `Playground.tsx` | Theme editor with Simple and Pro modes |
| `/swatch/<id>.svg` | `vite.config.ts` | Serves the files in `docs/swatches/` |

## Page rules

- **No router.** Each page is a real HTML file (D1). A new page needs an `.html` file, an entry, a `rollupOptions.input` line and a clean-URL rewrite in `vite.config.ts`.
- **Prerender.** `npm run build` renders `/` and `/themes` to HTML with a small Vite SSR script, and React hydrates them. The first render must not read browser state, or the markup diverges. `/editor` renders only in the browser.
- **Hydration guard.** An inline script makes the page inert until React attaches, so no first click is lost. A 3-second timer lifts the guard if the bundle never runs. Keep both.
- **`app/public/404.html` must exist.** Without it Cloudflare Pages answers a missing script with the homepage and status 200, and a stale page breaks.
- **Redirects live in `app/public/_redirects`.** Published URLs keep working.
- **Screenshot mode.** `/?theme=<id>&shot=1` renders one card without site chrome and sets `data-shot-ready` on the root element. `scripts/screenshots.mjs` waits for it. Nothing interactive may appear in this mode.
- **Preview panes are colored by hand** in `app/src/samples/Panes.tsx`. They do not prove that a generated editor file maps a scope ([`formats.md`](formats.md)).
- Prose in the sample Markdown pane is marketing copy, because it is in every screenshot.

## Editor rules

- **One draft, two modes** (D5). Simple and Pro edit the same draft. It autosaves to `localStorage` under `candela-editor-state-v1`. Keep stored drafts loadable.
- **A Simple edit changes only the tokens it owns.** Every other token keeps its hex. The exception is a background change that crosses between light and dark, which refits every token.
- **Input is free, export is gated.** Sliders may go into failing values. Downloads and "Copy theme JSON" stay blocked until every hard rule passes. "Download draft JSON" and share links always work.
- **Rules come from `lib/rules.js`.** Never copy a threshold into the app. `ruleMessages.ts` maps rule messages to plain language by pattern, and a unit test fails when a message changes.
- **Invalid hex text stays in the field.** The draft only receives valid `#rrggbb`.
- **Share links** carry `{draft, mode}` in the URL fragment, so the theme never reaches a server. `/editor?theme=<id>` opens a shipped theme. Both ask before they replace a stored draft, and never with `window.confirm`.
- **The preview is mouse input only.** A click on a colored word selects its token. The left rail is the keyboard path, so preview words are not tab stops.
- **Jumps are instant**, not smooth. Smooth scroll overshoots while a section expands and ignores reduced motion.
- **Layout.** Controls, preview and inspector scroll separately. At 980px and below they become one column in that order. The page never scrolls sideways.
- Exports call the same emitters as the release build. Colorblind simulation is view state and is not saved.
