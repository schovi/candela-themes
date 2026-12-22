# Marketplace listings

Which copy and images each listing uses. The wording lives in [`lib/copy.js`](../lib/copy.js). Never repeat it here.

## Copy rules

`npm run validate` checks these rules.

- No theme counts in marketing copy. Write "a family", not "14 light, 2 dark".
- Never present Candela as a light-only set.
- Each export stays within its cap, and `DESCRIPTION` starts with `SUMMARY`.
- The meta tags in `app/index.html` and the tagline in `README.md` match `lib/copy.js`.

| Export | Cap | Used by | Source of the cap |
|---|---|---|---|
| `TAGLINE` | 60 | Site headline, README | None. A longer line stops working as a brand line |
| `SUMMARY` | 100 | Zed, JetBrains card, GitHub repo description, `og:description` | The JetBrains card cut text at character 102 |
| `DESCRIPTION` | 350 | VS Code, package READMEs, JetBrains page, meta description | GitHub allows 350 characters |
| `SUBLIME_DESCRIPTION` | 350, not checked | Sublime README, `candela-themes-sublime` repo description | Same |

`SUBLIME_DESCRIPTION` says "color schemes". Sublime uses "theme" for UI themes, and Package Control asked for the change in [#9493](https://github.com/sublimehq/package_control_channel/pull/9493).

Print a variant for a hand-typed field: `node -p "require('./lib/copy.js').SUMMARY"`.

## Where listings get their copy

Copy reaches the stores through a normal release, never through a web form.

| Store | Copy comes from |
|---|---|
| VS Code, Open VSX | `build/vscode/package.json` and `README.md` |
| JetBrains | `<description>` in `plugin.xml`. It is HTML, not Markdown |
| Zed | `build/zed/extension.toml` and `README.md` |
| Sublime | `build/sublime/README.md`. The channel entry has no description |
| Neovim | `build/nvim/README.md` |

`lib/emitters/readmes.js` builds the READMEs.

## Images

- **Gallery:** every README shows every theme in source order, because users do not install a theme they cannot see. The files are `docs/screenshots/examples/candela-<id>.png`.
- **Lead images:** VS Code, Sublime and Zed open with two full-window shots from `docs/screenshots/<tool>/`. They show the sidebar and status bar, which the gallery cannot. Neovim opens with the Sepia Paper card.
- **URLs:** use `raw.githubusercontent.com/schovi/candela-themes/main/...`. A `github.com/.../raw/...` URL redirects, and Package Control then drops the image.
- **JetBrains:** upload images by hand in the plugin's web form.
- `npm run validate` fails when a theme image or lead image is missing.

How to take them: [`screenshots/README.md`](screenshots/README.md).
