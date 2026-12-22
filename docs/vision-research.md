# Vision and color research

What vision science and accessibility guidance support, and what Candela learned from its own dark palettes. This file says why the palette rules hold. [`themes.md`](themes.md) states the rules.

## Eye comfort

- **Halation is a dark-mode problem.** Light text on a dark ground blooms. Astigmatism makes it worse, because a dark ground opens the pupil and exposes more of the imperfect lens. This is the main argument for light themes. A pure white page causes glare instead, which is real but less documented. Sources: [Level Access](https://www.levelaccess.com/blog/accessibility-for-people-with-astigmatism/), [NN/g](https://www.nngroup.com/articles/dark-mode/), [dark-mode myths](https://stephaniewalter.design/blog/dark-mode-accessibility-myth-debunked/).
- **Light themes do not suit everyone.** People with cataracts or severe photophobia do better in dark mode. Never present light themes as a universal prescription.
- **"21:1 contrast hurts" is lore, not science.** Reading performance rises with contrast, and low-vision users read best at the maximum. Dark gray on off-white is a comfort preference. Say so, and never claim that 21:1 is harmful. Arclight Dawn serves the readers who want the maximum. Sources: [WCAG 1.4.6](https://www.w3.org/WAI/WCAG21/Understanding/contrast-enhanced.html), [UX Movement](https://uxmovement.com/content/why-you-should-never-use-pure-black-for-text-or-backgrounds/).
- **Color fringing comes from saturation, not from the number of hues.** The eye cannot focus all wavelengths at once, so saturated text gets fuzzy edges, worst in blue. Desaturation is the rule that matters. "6 to 8 hues" is taste. Sources: [W3C visual contrast](https://www.w3.org/WAI/GL/WCAG3/2021/how-tos/visual-contrast-of-text/), [ARC guide](https://www.readtech.org/ARC/guides/designing-with-visual-contrast/).
- **Low-blue palettes help sleep, not eye strain.** Blue light suppresses melatonin a little at screen intensity. It does not cause digital eye strain. Hearth is about sleep hygiene. Sources: [AAO](https://www.aao.org/eye-health/tips-prevention/are-computer-glasses-worth-it), [Cochrane review](https://pubmed.ncbi.nlm.nih.gov/42349548/).

## Contrast

- **WCAG 2 is reliable for light themes and too generous for dark ones.** In a light theme Lc 60 is about 4.5:1 and Lc 75 about 7:1. In a dark theme, ink at 7.6:1 can sit at Lc 63 and comments at 4.6:1 at Lc 40. The validator therefore also warns on APCA. Sources: [APCA in a nutshell](https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html), [WCAG comparison](https://github.com/Myndex/SAPC-APCA/discussions/30).
- **Every syntax token needs 4.5:1 on every ground it is painted on.** WCAG 1.4.3 has no exemption for code. AAA on every accent does not work on light grounds, because the colors converge. Sources: [a11y-syntax-highlighting](https://github.com/ericwbailey/a11y-syntax-highlighting), [GitHub contrast improvements](https://github.blog/changelog/2023-03-28-light-and-dark-theme-color-contrast-improvements/).
- **Comments are not exempt.** They carry information. Solarized comments at about 2.8:1 are the known defect. Comments may be quieter through hue, not through contrast below 4.5:1. Sources: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [What's wrong with Solarized](https://github.com/jan-warchol/selenized/blob/master/whats-wrong-with-solarized.md), [Tonsky](https://tonsky.me/blog/syntax-highlighting/).
- **Selection never repaints text.** Syntax colors show through it, so they must clear 4.5:1 on it. Source: [VS Code theme colors](https://code.visualstudio.com/api/references/theme-color).

## Color-vision deficiency

- **Blue and orange is the safe pair.** It survives protanopia, deuteranopia and tritanopia. Source: [Okabe-Ito](https://jfly.uni-koeln.de/color/).
- **Purple collapses into blue** for protans and deutans, because its red part disappears. Separate the two by lightness, not by hue.
- **Red and green diagnostics need three measures together.** Shift red toward vermillion (`#D55E00` style) and green toward teal (`#009E73` style). Separate them in luminance, so they read in grayscale. Do not rely on color alone. GitHub tuned its red and green and still had to ship separate colorblind themes. Source: [Primer issue](https://github.com/primer/github-vscode-theme/issues/394).
- **Simulate on linear RGB.** The validator applies the Machado 2009 matrices to linear RGB and compares in OKLab. Gamma-encoded values misjudge dark colors.

## Dark palettes

Eight dark candidates were authored, validated and rendered in 2026-07. Four shipped as `arclight-dusk`, `amber-mono`, `hearth-dusk` and `azure-mono`. The candidates and their colors are in git: `git show v1.3.0:docs/dark-palette-exploration.md`. These findings still bind:

- **Dark text colors share a narrow bright band.** To clear AA on a dark ground, a token must be lighter than about `#999`. A light ground leaves much more room.
- **Ultra-low chroma does not work in dark.** With almost no hue, lightness is the only channel left, and seven syntax tokens do not fit in the band. Two candidates passed every rule and rendered as plain text. This is why E-Ink Slate has no dark counterpart. Revisit only if the AA rule changes (D12).
- **Acuity-first converges.** AAA accents on near-black all turn pastel. Two independent attempts looked the same, so one such theme is enough.
- **Low-blue has few hues.** Warm accents sit in a 60-degree arc. Push `str` and `builtin` away from amber, or keywords, functions and types look alike.
- **Near-monochrome works.** One saturated hue is easy to see against grays. The diagnostics still need their own hues.
- **Do not tint `ink` toward the accents.** A rose `ink` merged with rose keywords and types.
- **Do not use pure black as `bg`.** No rule forbids it, but `#000000` gives the most smear on OLED.
