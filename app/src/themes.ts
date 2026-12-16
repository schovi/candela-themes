// The single import of the source-of-truth JSON. If the JSON moves, only this
// one line changes.
import data from '../../themes/candela-themes.json';
import type { CSSProperties } from 'react';

export type ColorToken =
  | 'bg' | 'surface' | 'border' | 'ink' | 'ink2' | 'faint'
  | 'selection' | 'cursor' | 'lineHighlight'
  | 'kw' | 'str' | 'fn' | 'num' | 'type' | 'builtin' | 'punct'
  | 'error' | 'warning' | 'ok';

export type ThemeCategory = 'tone' | 'heritage' | 'experiment' | 'solo';
export type AnsiHueSlot = 'red' | 'green' | 'yellow' | 'blue' | 'magenta' | 'cyan';

export interface Theme {
  id: string;
  name: string;
  category: ThemeCategory;
  pair?: string;
  tone: string;
  tags: string[];
  mode: 'light' | 'dark';
  description: string;
  fonts: { code: string; prose: string };
  colors: Record<ColorToken, string>;
  ansi?: Partial<Record<AnsiHueSlot, ColorToken>>;
}

export interface AnsiMapping {
  note: string;
  hues: Record<AnsiHueSlot, ColorToken>;
  neutrals: Record<'light' | 'dark', Record<'black' | 'white' | 'brightBlack' | 'brightWhite', ColorToken>>;
}

const themeData = data as { themes: Theme[]; featured: Theme[]; ansiMapping: AnsiMapping };

export const themes: Theme[] = themeData.themes;
export const featuredThemes = themeData.featured;
export const galleryThemes = [...themes, ...featuredThemes];
export const ansiMapping = themeData.ansiMapping;
export const themesById = new Map(galleryThemes.map((t) => [t.id, t]));

// Category chips are derived from the values actually present, so a category with
// no themes in it never renders an empty filter.
export const CATEGORY_ORDER: ThemeCategory[] = ['tone', 'heritage', 'experiment', 'solo'];
export const usedCategories = CATEGORY_ORDER.filter((c) => galleryThemes.some((t) => t.category === c));

export const CATEGORY_BLURB: Record<ThemeCategory, string> = {
  tone: 'The mood of the page: warm, cool, pastel, fresh.',
  heritage: 'Palettes you already know, retuned to Candela’s contrast floors.',
  experiment: 'One comfort idea pushed hard — near-monochrome, low blue light, maximum acuity.',
  solo: 'Belongs to no family, and does not need to.',
};

// Light/dark comes from the explicit, validated `mode` field on each theme.
export const isDarkTheme = (theme: Theme) => theme.mode === 'dark';
export const darkThemes = themes.filter(isDarkTheme);
export const lightThemes = themes.filter((t) => !isDarkTheme(t));

// Map every theme token to a CSS variable, plus the code/prose fonts, so any
// preview renders straight from the source-of-truth values.
export function themeVars(theme: Theme, includeFonts = true): CSSProperties {
  const vars: Record<string, string> = {};
  if (includeFonts) {
    vars['--code-font'] = `'${theme.fonts.code}'`;
    vars['--prose-font'] = `'${theme.fonts.prose}'`;
  }
  for (const [token, hex] of Object.entries(theme.colors)) {
    vars[`--${token}`] = hex;
  }
  return vars as CSSProperties;
}

// The token catalog (roles by group), from the same source of truth. The
// playground iterates it and feeds it to the shared rule module's
// expectedTokens() so "which tokens must exist" is never hard-coded twice.
export interface TokenReference {
  ui: Record<string, string>;
  syntax: Record<string, string>;
  diagnostics: Record<string, string>;
}
export const tokenReference = (data as { tokenReference: TokenReference }).tokenReference;
