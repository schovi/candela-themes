# Decisions

Product and technical decisions, grouped by area. IDs are stable and never reused. The next free ID is D18.

Check the Status column before you act on an entry:

| Status | Meaning |
|---|---|
| Active | Current |
| Refined by X | Still active. X changes one part, read both |
| Superseded by X | Dead. Read X |

Add a decision only when a future agent might plausibly flip the default. Open questions live in their task under `docs/backlog/`. The full text of D1 to D17 is in git: `git show v1.3.0:docs/decisions.md`.

## Palettes

| # | Topic | Decision | Status | Date |
|---|---|---|---|---|
| D12 | Dark versions of the experiments | Acuity-first, near-monochrome and low-blue have dark themes. Ultra-low chroma has none. Reason: two candidates passed every rule and still rendered as plain text, because AA on a dark ground leaves too little lightness range ([research](vision-research.md#dark-palettes)). The accent-hue warnings of single-accent and low-blue themes are expected. Revisit only if the AA rule changes. | Active | 2026-07-29 |
| D13 | What makes a palette distinct | The accent hue set makes a palette distinct, not the page tint. Harbor Dawn leads with gold and has a deep blue `ink` (`#17364f`). Do not neutralize that ink. Reason: its first version had the hues of `apricot` and `sepia-paper` and read as a copy of them. Compare themes by the area each token paints. A plain average over tokens misleads. | Active | 2026-07-31 |
| D14 | Pairs and names | A light and dark pair is recorded in `pair`, never in the name. Names carry no number, because reordering would rename shipped themes that users have stored. A pair is a shared design goal, not a visual match: do not tint Arclight's neutral grounds to make its pair obvious. `graphite-mono` pairs with `azure-mono`, the closer of its two dark readings. Unpaired is the default. Do not force a partner or store "unpaired". | Active | 2026-07-31 |
| D15 | Theme kind | `category` holds the kind: `tone`, `heritage`, `experiment` or `solo`. Pairing stays in `pair`, and the gallery derives its pair filter from it. Reason: one shared field would lose either the kind or the pair. `solo` is for themes with no family, such as editor drafts. `ink-coral` is `tone`: a punchy palette, not an acuity study. | Active | 2026-07-31 |
| D16 | ANSI slots follow hue | Red, green and yellow come from `error`, `ok` and `warning`, and must match in hue. Blue, magenta and cyan default to `fn`, `type` and `builtin`, with a per-theme `ansi` override, and only warn. Neutral slots depend on `mode`. Reason: programs choose slots by meaning, and role mapping made diff additions and deletions look the same. Rejected: 16 colors per theme (drift) and a nearest-hue pick at build time (hidden mapping). | Active | 2026-10-05 |
| D17 | Contrast on every ground | Text tokens are checked on `bg`, `surface`, `lineHighlight`, `selection` and the status washes, not only on `bg`. Reason: in dark themes `surface` and `lineHighlight` are lighter than `bg`, so text lost contrast there. The wash alpha lives in `WASH_ALPHA_HEX`, so the validator checks what ships. | Active | 2026-10-05 |

## Site and editor

| # | Topic | Decision | Status | Date |
|---|---|---|---|---|
| D1 | Static multi-page site | One real HTML file per page, no router and no single-page app. Reason: hosting stays a plain static serve with clean URLs and no rewrite rules. Do not add a router. | Active | 2026-07-18 |
| D2 | Separate Editor and Builder pages | Each tool had its own page. | Superseded by D5 | 2026-07-18 |
| D3 | Cloudflare Pages with git integration | A push to `main` deploys, and pull requests get previews. The build command runs the validator first, so a broken palette never ships. CI runs the same gate. Reason: the DNS zone is already on Cloudflare, and no deploy step needs credentials. | Refined by D4 | 2026-07-19 |
| D4 | Domain `candela.ink` | `candela.ink` is canonical. `candela.schovi.cz` redirects with a 301 through `app/public/_redirects`. Reason: two live URLs split links and search results. | Active | 2026-07-19 |
| D5 | One editor, two modes | `/editor` has Simple and Pro modes over one saved draft. `/builder` redirects to it. Reason: two pages meant two drafts, and a choice of tool before the user knew the difference. | Active | 2026-07-19 |

## Naming and copy

| # | Topic | Decision | Status | Date |
|---|---|---|---|---|
| D7 | `candela` and `candela-themes` | `candela` is the brand: publisher, namespace, vendor and domain. `candela-themes` is the product: repo, packages and extension ids. The display name is "Candela Themes". Reason: a product named only "Candela" is hard to find and collides with other ids. | Active | 2026-07-20 |
| D9 | One copy module | `lib/copy.js` holds the pitch in several lengths, and each surface takes the one that fits. `DESCRIPTION` starts with `SUMMARY`, so a cut lands after a full sentence. The voice puts comfort first and never presents Candela as light-only. `npm run validate` gates it. Reason: three copies had drifted, and stores cut the long one mid-sentence. | Active | 2026-07-25 |

## Release

| # | Topic | Decision | Status | Date |
|---|---|---|---|---|
| D6 | Download links | Link to GitHub `releases/latest`. No aliases or mirrors on `candela.ink`. Reason: GitHub already serves stable URLs, and a mirror can drift. | Active | 2026-07-20 |
| D8 | `main` is not protected | `main` has no ruleset, because a ruleset would block the version commit that the release workflow pushes. GitHub refuses an Actions bypass on a user-owned repo (`422`). The `v*` tags and the `marketplace` environment are protected. T46 holds the options. | Active | 2026-07-24 |
| D10 | Split delivery by reversibility | `dist-repos` runs with no approval, because we own those repos. VS Code, Open VSX and JetBrains wait for approval in the `marketplace` environment, because a published version can never be reused. Store tokens stay out of the job that pushes to `main`. D10 also chained delivery to the release. D11 removed that. | Refined by D11 | 2026-07-25 |
| D11 | Release and Publish are two dispatches | `Release` stops at the GitHub Release. `Publish` is dispatched by hand with the tag as the `ref` input. Reason: one run with two failure domains is hard to read, and `--ref <tag>` runs the workflow file from that tag, which can be stale or missing. | Active | 2026-07-27 |
