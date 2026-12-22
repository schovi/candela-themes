# Formats

One emitter module per tool lives in `lib/emitters/`. Emitters are pure: theme in, strings out. The code is the source of truth for each token mapping. This file holds what the code does not make obvious.

| Piece | Job |
|---|---|
| `lib/emitters/index.js` | `FORMAT_EMITTERS` exports one theme for the editor. `emitFullFamily` returns the whole `build/` tree. Both use the same builders |
| `lib/emitters/shared.js` | ANSI resolution (`resolveAnsi`, `resolveTerminal`) and shared constants |
| `lib/emitters/scopes.js` | TextMate scopes shared by VS Code and Sublime |
| `lib/emitters/vim-groups.js` | Highlight groups shared by Vim and Neovim |
| `lib/emitters/readmes.js` | Store READMEs inside the packages |
| `scripts/generate.js` | Writes `build/`. Wipes it first |
| `scripts/package-*.js` | Turns `build/` into archives in `dist/`. Artifacts need not be byte-identical, `build/` must be |

## Add a format

1. Write the emitter module and a test beside it.
2. Register it in `FORMAT_EMITTERS`, `INSTALL_STEPS` and `emitFullFamily`. A terminal needs only `TERMINAL_FORMATS` and `INSTALL_STEPS`.
3. Update the expected format count and the log lines in `scripts/generate.js`.
4. Package it: a `bundles[]` entry in `scripts/package-bundles.js` for drop-in files, or a new `package-<tool>.js` in the `package` script chain.
5. Add its line to `FORMAT_DESCRIPTIONS` in `app/src/ExportControls.tsx`, and an install section to `README.md`.
6. For an editor, add its files to `REQUIRED_SCOPES` in `scripts/validate.js`.

## Rules for every emitter

- **Map prose, markup tags and object keys.** Without them Markdown, HTML, YAML and JSON render as flat `ink` while every contrast check passes.
- **Use `WASH_ALPHA_HEX`** from `lib/rules.js` for a translucent background behind text. A new wash also goes into `WASH_TOKENS`, so the validator checks it.
- **Set the selection and cursor text colors.** Many tools replace an unset value with their own, which repaints or hides the text. Use the option that keeps the cell color.
- **Set every surface the tool colors by default.** An unset key brings the tool's own grays or neon accents into the window.
- **`separateInstall` gives a featured theme its own package identity**, so a manual install never replaces Candela. Release output ignores `featured[]`.
- **ANSI slots come from `ansiMapping`** plus the theme's `ansi` overrides (D16). Never map slots in an emitter.

## Per tool

| Tool | Know this |
|---|---|
| VS Code | Declares semantic highlighting, or TypeScript, Rust and Python get TextMate scopes only. Bracket colors all use `punct` |
| JetBrains | `.icls` hex has no `#`, `.theme.json` hex has one. The plugin loads the scheme as `.xml`, and manual import accepts only `.icls`, so both ship |
| Zed | One family file inside an extension folder. Object keys are `property`, markup tags are `tag` |
| Sublime | Say "color scheme", never "theme". Only the Adaptive UI theme colors the sidebar and tabs. The bundled plugin asks once before it switches |
| Neovim | A Lua colorscheme, not base16. It loads with no plugin |
| Vim | Needs `cterm` fallbacks (nearest xterm-256 index). A change to the shared groups also changes Neovim output |
| Emacs | Plain `deftheme` files, no loader package |
| Xcode | The file name is the name in the picker, so it has spaces. Colors are float RGBA strings. The user's font stays |
| Obsidian | One `Candela` theme. The Style Settings plugin picks the light and dark palettes, and defaults work without it. The Editing and Reading views highlight separately |
| Windows Terminal | Each file is a fragment to merge into `settings.json`, not a replacement. Magenta is called purple |
| Warp | ANSI colors are listed by name in alphabetical order, not slot order |
| Slack | String order is navigation, selected items, presence, notifications. Slack chrome is outside the contrast rules |
