# Done

Finished tasks, newest first. Their files are deleted. Read one from git:

- T1 to T66: `git show v1.3.0:workflow/done/<file>`. `git ls-tree --name-only v1.3.0 workflow/done/` lists the files.
- Later tasks: `git log --diff-filter=D --format=%h -1 -- 'docs/backlog/tasks/T<N>-*'`, then `git show <commit>^:docs/backlog/tasks/<file>`.

Old prose and code comments write `task 045` for T45. The project was called Aurora until 2026-07-18, and older task files use that name.

| ID | Task | Done | Result |
|---|---|---|---|
| T64 | Slack custom theme format | 2026-08-12 | Every theme ships as a four-color Slack string with the two toggle settings. |
| T63 | Warp terminal format | 2026-08-12 | Every theme ships as a Warp YAML file. |
| T62 | Xcode colorscheme format | 2026-08-12 | Every theme ships as an `.xccolortheme` file for Xcode. |
| T66 | Theme swatch strip generator | 2026-08-11 | `npm run swatches` writes a small SVG per theme, and the site serves it at `/swatch/<id>.svg`. |
| T61 | Vim 8/9 colorscheme format | 2026-08-11 | Every theme ships for Vim 8 and 9 with 256-color fallbacks. Vim and Neovim share their highlight table. |
| T60 | Emacs colorscheme format | 2026-08-11 | Every theme ships as an Emacs `deftheme` file. |
| T59 | Obsidian theme package | 2026-08-10 | One Obsidian theme carries every palette, chosen through the Style Settings plugin. |
| T65 | Harbor: a warm-cream / deep-blue theme pair | 2026-07-31 | Harbor Dawn and Harbor Dusk shipped. Dawn leads with gold and has a blue `ink` (D13). |
| T58 | Explore the dark palette space and propose candidates | 2026-07-29 | Eight dark candidates were tested. Ultra-low chroma does not work in dark (D12). |
| T57 | Four more dark themes, derived from the popular classics | 2026-07-29 | Nightshade, Blue Hour, Ember, and Moss & Magenta shipped, derived from Dracula, Tokyo Night, Gruvbox and Monokai. |
| T45 | Unify and polish Candela copy across every read surface | 2026-07-25 | All product copy comes from `lib/copy.js`, and the validator checks length, voice and drift (D9). |
| T56 | Harden validation display plumbing against rules drift | 2026-07-24 | The editor reads the token list from `lib/rules.js`, and a unit test catches reworded rule messages. |
| T55 | Editor polish batch: dead control, truncation, alignment, collision hint | 2026-07-24 | Dead notice code is gone, labels fit, start cards align, and equal accents show a hint. |
| T54 | Align editor single-theme exports with release emitters | 2026-07-24 | Single-theme JetBrains and Zed exports use the same scaffold as the release packages. |
| T53 | Editor a11y and popover/dialog behavior pass | 2026-07-24 | Editor controls have accessible names, real tabs, and popovers that close on Escape. |
| T52 | Stop swallowing the first click after page load | 2026-07-24 | The page is visibly inert until React attaches, so no first click is lost. |
| T51 | Lenient hex input and honest invalid-state UI | 2026-07-24 | Hex fields accept short, uppercase and hashless values, and an invalid value no longer disables the sliders. |
| T50 | Retune Sepia Paper to six distinct accent hues | 2026-07-24 | The `num` color of Sepia Paper moved to golden olive, so the theme has six accent hues. |
| T49 | Dark theme authoring in both editor modes | 2026-07-24 | Both editor modes can author dark themes, and auto-fix respects the chosen mode. |
| T48 | Simple-mode edits touch only their own tokens | 2026-07-24 | A Simple edit changes only its own tokens and keeps palette-helper adjustments. |
| T47 | Unify the editor layout | 2026-07-22 | The editor zones share one visual style, and the header shows when the draft was saved. |
| T43 | Editor inspect mode: click the preview to select a token | 2026-07-20 | A click on a word in the preview opens the control of its token. |
| T42 | Editor flow wiring: cross-zone jumps | 2026-07-20 | Every token named in the inspector jumps to its control. |
| T41 | Editor app shell: full-width workspace | 2026-07-20 | The editor fills the window with controls, preview and inspector as separate scroll areas. |
| T32 | End-to-end release distribution | 2026-07-20 | CI builds and publishes GitHub Releases, and a runbook covers each store. |
| T29 | App icon: "cd" candle-flame mark | 2026-07-20 | The existing raster icon set became the VS Code Marketplace icon. No master SVG was drawn. |
| T16 | Zed extension packaging | 2026-07-20 | `build/zed/` is a valid Zed extension, and `npm run package:zed` packages it. |
| T15 | JetBrains plugin build + packaging | 2026-07-20 | `npm run package:intellij` builds an installable JetBrains plugin zip. It needs a system JDK and Gradle. |
| T44 | Homepage simplify: coherent hero, product sooner | 2026-07-19 | The homepage has a short hero with a live demo, and the theme grid comes sooner. |
| T40 | Editor re-skin: precision instrument | 2026-07-19 | The editor controls became calibrated scales with a hue dial that shows every accent. |
| T39 | Shareable draft links | 2026-07-19 | A draft can be shared as a link that carries the theme in the URL fragment. |
| T38 | Colorblind and grayscale preview simulation | 2026-07-19 | The editor preview can simulate grayscale, protan and deutan vision. |
| T37 | In-app dialogs, resume banner, and notices | 2026-07-19 | In-app dialogs replaced the browser confirm boxes, and unknown theme links show a notice. |
| T36 | Validation clarity and export guidance | 2026-07-19 | Rule messages say in plain language which control to change, and a blocked export links to the reasons. |
| T35 | Token↔preview highlighting and plain-language labels | 2026-07-19 | Pointing at a token highlights the words it colors, and tokens have plain labels. |
| T34 | Two-way Simple↔Pro and wizard simplification | 2026-07-19 | Switching between Simple and Pro works both ways without a warning dialog. |
| T33 | Editor correctness & trust fixes | 2026-07-19 | The editor's export passes the validator, `mode` must match the background, and invalid hex never enters the draft. |
| T31 | Multi-format theme exports: client-side zips with install manuals | 2026-07-19 | The editor exports a zip for any tool, in the browser, with the same emitters as the release build. |
| T30 | Unified theme tool: one page, simple/pro modes, helpers, persistence | 2026-07-19 | `/editor` is one tool with Simple and Pro modes over one saved draft (D5). |
| T28 | Pre-render Home + Themes to static HTML (build-time SSG) | 2026-07-19 | The build prerenders the homepage and the gallery with a small Vite script, and React hydrates them. |
| T20 | Host & auto-publish the theme explorer on Cloudflare Pages | 2026-07-19 | Cloudflare Pages publishes the explorer from `main`, and validation gates each deploy (D3). |
| T19 | Release bundles for drop-in formats (terminals + Helix) | 2026-07-19 | `npm run package:bundles` writes one archive per drop-in tool with install notes. |
| T18 | Neovim plugin layout + packaging | 2026-07-19 | The Neovim output uses the `colors/` plugin layout and ships as a release archive. |
| T17 | Sublime Text package packaging | 2026-07-19 | `npm run package:sublime` writes an installable `.sublime-package`. |
| T27 | Homepage A/B/C name preview (Aurora / Fovea / Candela) | 2026-07-18 | A `?name=` switch compared Aurora, Fovea and Candela on the live site. Candela won, and the switch is gone. |
| T26 | Homepage story cross-links to Themes, Editor, and Builder | 2026-07-18 | The homepage text links to the gallery and the tools. |
| T25 | "Customize" deep-link from gallery cards into the Editor | 2026-07-18 | A Customize link on each gallery card opens the editor with that theme. |
| T24 | Split the Lab into separate Editor and Builder pages | 2026-07-18 | The editor and the builder got their own pages (D2). T30 merged them again. |
| T23 | The Lab: rename & recopy Playground + Guided | 2026-07-18 | The two tools got clear names and intro copy on one Lab page. T24 split that page. |
| T22 | Themes gallery: search, filters, per-theme anchors | 2026-07-18 | `/themes` has search, filters and a link per theme. Every theme declares `mode`. |
| T21 | Explorer as a public site: multi-page shell + homepage | 2026-07-18 | The explorer became a static multi-page site with a homepage and shared navigation (D1). |
| T14 | Guided theme page: derive a valid palette from a few choices | 2026-07-17 | A guided page derives a valid palette from mood, accent hues and diagnostics. |
| T13 | Playground pro page: HSL sliders with passing-zone hints | 2026-07-17 | Each token has hue, saturation and lightness sliders that show which lightness range passes. |
| T12 | Build/dist split + proper VS Code extension packaging | 2026-07-17 | `build/` holds generated sources, `dist/` holds packages, neither is committed. VS Code gets a real `.vsix`. |
| T11 | Retire docs/design-handover/ | 2026-07-17 | The original design folder is gone. The source JSON moved to `themes/`. |
| T10 | Theme playground: rule-guarded theme editing | 2026-07-17 | A playground edits a theme with live rule feedback. Export is blocked while a hard rule fails. Rules moved to `lib/rules.js`. |
| T9 | Theme explorer app + automated screenshots | 2026-07-17 | The `app/` explorer replaced the static showcase pages, and Playwright takes the gallery screenshots. |
| T8 | Accessibility contrast pass: palettes, validator floors, honest prose | 2026-07-17 | Comments, syntax and diagnostics clear 4.5:1 on `bg`, diagnostics got unique colors, and the validator gates both. |
| T7 | AGENTS.md agent-behavior instructions | 2026-07-17 | `AGENTS.md` describes the safe way to change or add a theme. |
| T6 | Root README + install docs + screenshot gallery | 2026-07-17 | The root README has the theme table, a gallery and install steps per tool. |
| T5 | Invariant + contrast validator | 2026-07-17 | `scripts/validate.js` turns the design rules into a gate that fails with the theme and token. |
| T4 | Extra editor formats: Zed, Sublime, Neovim, Helix | 2026-07-17 | Zed, Sublime, Neovim and Helix get themes. Neovim uses a Lua colorscheme instead of base16. |
| T3 | IntelliJ/JetBrains packaged plugin | 2026-07-17 | One JetBrains plugin source layout carries an editor scheme and a UI theme per palette. |
| T2 | VS Code packaged extension | 2026-07-17 | One VS Code extension folder carries every theme. |
| T1 | Generator core + terminal formats | 2026-07-17 | The generator reads the source JSON and writes themes for six terminals. It uses Node with no dependencies. |
