# Candela Themes

Light and dark color themes for editors, terminals and Slack, tuned for eye comfort. One JSON file holds every palette. A generator writes one theme per tool, and `candela.ink` lets people browse and edit them.

Open work starts at [`docs/backlog/README.md`](docs/backlog/README.md).

## Where to look

| Question | Source |
|---|---|
| What should I work on next? | [`docs/backlog/README.md`](docs/backlog/README.md), "How to pick a task" |
| What does a token mean? Which rules must a palette pass? | [`docs/themes.md`](docs/themes.md) |
| Why does a color rule exist? Why is there no dark E-Ink Slate? | [`docs/vision-research.md`](docs/vision-research.md) |
| Why is it built this way? | [`docs/decisions.md`](docs/decisions.md) |
| Was this tried before? | [`docs/backlog/DONE.md`](docs/backlog/DONE.md), then the rejected list in [`docs/backlog/IDEAS.md`](docs/backlog/IDEAS.md) |
| How do I cut and deliver a release? | The `release` skill. Pipeline, secrets and stores: [`docs/release-runbook.md`](docs/release-runbook.md) |
| Which text and images does a store listing use? | [`docs/marketplace-listing.md`](docs/marketplace-listing.md) |
| How do users install or build it? | [`README.md`](README.md) |
| How do I write docs? | [`docs/style.md`](docs/style.md) |

## Before you edit

| If you edit | Read |
|---|---|
| `themes/candela-themes.json`, `lib/rules.js`, `lib/colors.js`, `scripts/validate.js` | [`docs/themes.md`](docs/themes.md) |
| `lib/emitters/**`, `scripts/generate.js`, `scripts/package-*.js` | [`docs/formats.md`](docs/formats.md) |
| `app/**` | [`docs/app.md`](docs/app.md) |
| `lib/copy.js`, `app/*.html` meta tags, any listing text | [`docs/marketplace-listing.md`](docs/marketplace-listing.md) |
| `.github/workflows/**`, `scripts/publish-extension-repos.js` | [`docs/release-runbook.md`](docs/release-runbook.md) |
| `docs/screenshots/**` | [`docs/screenshots/README.md`](docs/screenshots/README.md) |
| `docs/swatches/**`, `lib/swatch.js`, `scripts/swatches.mjs` | [`docs/swatches/README.md`](docs/swatches/README.md) |

## Reading cheaply

- Decisions: search by ID or keyword, for example `grep -n "| D14 |" docs/decisions.md`. Check the Status column.
- Palettes: read one theme with `node -p "require('./themes/candela-themes.json').themes.find(t => t.id === 'ember')"`.
- Read a task file before the code it names.
- Old prose and code comments write task IDs as `task 045`. That means `T45`.

## Rules

- Author colors only in `themes/candela-themes.json`. `build/` and `dist/` are generated and gitignored. Never edit or commit them.
- If a palette fails a rule, change the palette, not the rule.
- `scripts/generate.js` and `lib/` have no runtime dependencies, and `build/` output is deterministic.
- `lib/rules.js` is the only place for rule definitions. The validator and the editor both import it.
- `lib/copy.js` is the only place for the product pitch. Never write a theme count in marketing copy.
- Theme ids and names are a public contract. Users store them in their editor config.
- Do not move or delete files in `docs/screenshots/` or `docs/swatches/`. Published listings and the site load them from `main`.
- A finished task: delete its file, add a row to `docs/backlog/DONE.md`, and remove its row from `docs/backlog/README.md`.
- A lasting choice goes to `docs/decisions.md` in the commit that implements it.

## Checks

| Change touches | Run |
|---|---|
| Palettes, rules, copy, screenshots | `python3 -m json.tool themes/candela-themes.json > /dev/null`, `npm run validate`, `npm run build` |
| `lib/**` | The row above, plus `node --test lib/*.test.js lib/emitters/*.test.js` |
| `app/**`, or a palette or rule the editor derives from | `cd app && npm ci && npm test && npm run build` |
| Packaging | `npm ci && npm run release:dry-run` (needs JDK 17+ and Gradle 9+) |
| Docs only | `npm run validate` if `README.md` changed |

`npm test` in `app/` fails on a clean install until T71 is done.

The validator cannot judge hue or feel. After a visual change, run `npm run app` and look at `/themes` and `/editor`.

CI and the Cloudflare Pages build run the JSON check, the validator and the app build. They do not run the unit tests.

## Commits

- Imperative subject under 72 characters. No AI attribution lines.
- Commit the source and any regenerated screenshots or swatches together. Docs and decisions change in the same commit as the code they explain.
- A release runs only in CI. Never bump the version or tag by hand.
