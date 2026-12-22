# Themes

Token roles, palette rules, and how to add or change a theme. The research behind the rules is in [`vision-research.md`](vision-research.md). `lib/rules.js` holds every threshold.

## Tokens

Every theme defines every token. Nothing is implicit, so emitters need no per-theme cases.

| Token | Role |
|---|---|
| `bg` | Editor and terminal background |
| `surface` | Panels, cards, code area. Slightly lighter than `bg` |
| `border` | Dividers, borders, inactive UI |
| `ink` | Primary text |
| `ink2` | Secondary text, line numbers |
| `faint` | Comments, disabled text, placeholder |
| `selection` | Selection background |
| `cursor` | Caret |
| `lineHighlight` | Active-line background |
| `kw` | Keywords, storage |
| `str` | Strings, characters |
| `fn` | Function and method names, links |
| `num` | Numbers, constants |
| `type` | Types, classes, namespaces |
| `builtin` | Built-ins, symbols, inline code. The cyan or accent role |
| `punct` | Punctuation, operators, brackets |
| `error` | Errors, deletions |
| `warning` | Warnings |
| `ok` | Success, additions. May equal `str` |

A token means the same thing in every theme.

## Hard rules

`npm run validate` fails and names the theme and token.

- `bg` and `surface` are never `#ffffff`. `ink` is never `#000000`. `surface` is lighter than `bg`.
- `ink` clears 7:1 on `bg`, `surface` and `lineHighlight`, and 4.5:1 on `selection`.
- Every syntax and diagnostic token, `faint` and `ink2` clear 4.5:1 on `bg`, `surface`, `lineHighlight`, `selection` and the status washes (`WASH_ALPHA_HEX` over `surface`). In a dark theme `bg` is not the hardest ground (D17).
- `error` differs from `num`, `warning` from `kw` and `num`, `ok` from `error`.
- Purple tokens sit at least 0.05 OKLab L away from blue ones.
- `mode` is `light` or `dark`. OKLab L of `bg` is above 0.6 for light and below 0.6 for dark. Never infer the mode from `tone`.
- `category` is `tone`, `heritage`, `experiment` or `solo` (D15). `tags` is not empty.
- `pair` names an existing theme of the opposite mode that points back (D14).
- ANSI red, green and yellow sit on matching hues, black is darker than white, and bright black clears 4.5:1 on `bg` (D16).
- Every editor emitter maps the prose, markup-tag and object-key scopes ([`formats.md`](formats.md)).
- The screenshot file of every theme exists.
- Copy rules hold ([`marketplace-listing.md`](marketplace-listing.md)).

## Judgement rules

The validator warns or stays silent. A person decides.

- Keep accents desaturated. The warning starts at OKLCH chroma 0.17.
- Aim for 6 to 8 accent hues. This is taste. Near-monochrome and low-blue themes warn by design (D12).
- Let blue and orange carry the most meaning.
- `error` leans vermillion, `ok` leans teal, and the two differ in luminance.
- `punct` is its own muted step, not equal to `ink` or `faint`. `ink2` is stronger than `faint`.
- APCA stays above Lc 75 for `ink` and Lc 45 for the other text tokens.
- Tokens stay distinct for normal, protan, deutan and tritan vision.
- `selection` is visible against `bg` and `lineHighlight`.
- Blue, magenta and cyan ANSI slots sit on matching hues.

## Change a theme

1. Edit `themes/candela-themes.json`.
2. Run the palette checks in [`AGENTS.md`](../AGENTS.md).
3. Look at the theme in `npm run app`. Check `/themes` with the diagnostics pane on.
4. Run `npm run swatches:png` and `npm run app:screenshots`. Commit only the files of the themes you changed.

To lift contrast, move OKLCH lightness and keep hue and chroma. If a dark `selection` or `lineHighlight` is too bright, pull it toward `bg` first.

## Add a theme

1. Add one `themes[]` entry with `id`, `name`, `tone`, `tags`, `mode`, `category`, `description`, `fonts` and all `colors`. Use fonts already in the file. The name has no number.
2. Add `pair` only for a light and dark theme designed together.
3. Add `ansi` when `fn`, `type` or `builtin` do not fit the blue, magenta or cyan slot. It names the token that fits.
4. Follow "Change a theme". Every emitter picks the theme up.
5. Add the theme to the README table, gallery and id list.

`themes[]` holds release themes. `featured[]` holds website-only downloads, which stay out of packages, listings and release archives. A pair stays in one collection, so users can install both halves from the same place.

Before you author one:

- **Compare the hue set, not the page tint.** Similar accent hues make a duplicate, whatever the background (D13).
- **Author two or three grounds, validate and render each, then let the user pick.** A palette can pass every rule and still be unreadable.
- **Heritage themes are not copies.** Credit the source in `description` and give the theme its own name.
- **Dark grounds in use:** blue-gray reads as `nocturne`, warm charcoal as `ember`, `hearth-dusk` or `amber-mono`.
