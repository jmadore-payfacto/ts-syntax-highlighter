import type { Theme } from './types';
/**
 * Normalise one colour.
 *
 * Returns null rather than a guess for anything unrecognised, so a mistyped
 * colour is dropped and the theme's default shows through instead of the token
 * rendering in whatever `#zzz` computes to, which is transparent black.
 */
export declare function normalizeColor(value: unknown): string | null;
/**
 * How light a colour is, 0 to 1.
 *
 * Used only to guess whether a theme is light or dark when it does not say.
 * The coefficients are the usual perceptual weights: green carries most of the
 * apparent brightness, blue almost none, which is why a saturated blue
 * background is a dark theme and a saturated yellow one is not.
 */
export declare function relativeLuminance(color: string): number;
/** Every scope a rule applies to, however the file spelled them. */
export declare function normalizeScopes(scope: unknown): string[];
/** Read a published theme into the shape this library renders from. */
export declare function importTheme(raw: RawTheme, options?: ImportThemeOptions): Theme;
/** Read a theme from the JSON text of a published file. */
export declare function importThemeFromJson(json: string, options?: ImportThemeOptions): Theme;
/**
 * Remove `//` and block comments and trailing commas.
 *
 * VS Code reads its own theme files as JSONC, so a great many published themes
 * have comments in them and are not valid JSON. Refusing those would refuse
 * exactly the themes somebody hand-wrote and cared about.
 */
export declare function stripJsonComments(text: string): string;
export declare function themeChrome(theme: Theme): ThemeChrome;
/**
 * Reading a VS Code, TextMate or Shiki theme.
 *
 * `export-textmate.ts` goes the other way, and this is the higher-value
 * direction by a long way: it makes every theme anybody has ever published work
 * here, with no grammar work at all. A theme is a colour map plus a list of
 * scope rules, and this library already tokenizes into TextMate scopes - so the
 * only thing standing between a published theme and this renderer is the file
 * being read tolerantly.
 *
 * Tolerantly is the operative word. These files are hand-written by thousands
 * of people over fifteen years, and the format has drifted:
 *
 * - `scope` is sometimes an array, sometimes one string, and sometimes a
 *   comma-separated list in one string.
 * - Very old themes, converted from `.tmTheme`, put everything in a `settings`
 *   array instead of `tokenColors`, and give the editor's own colours as the
 *   first entry with no scope at all.
 * - `type` is often missing, and has to be inferred from the background.
 * - Colours come as `#rgb`, `#rrggbb`, `#rrggbbaa`, and occasionally with no
 *   `#` at all.
 * - `include` names another theme to inherit from, which cannot be resolved
 *   without a filesystem, so the caller supplies it if they want it.
 *
 * A theme that cannot be read at all throws. A theme with *parts* that cannot
 * be read drops those parts and keeps the rest, because a colour scheme missing
 * one scope rule is a working colour scheme and a thrown error is a blank page.
 */
/** A theme file as published, before anything has been checked. */
export declare interface RawTheme {
  name?: string
  type?: string
  include?: string
  colors?: Record<string, unknown>
  tokenColors?: unknown
  settings?: unknown
  [key: string]: unknown
}
export declare interface ImportThemeOptions {
  resolveInclude?: (reference: string) => RawTheme | null
  fallbackName?: string
}
/**
 * The colours the interface around the code should use.
 *
 * A themed page where only the code pane is themed reads as a code pane pasted
 * into an application. These are the five values that make the rest of the page
 * belong to the same surface, taken from the theme where it says and derived
 * from the background where it does not - so every imported theme yields a
 * complete set rather than a set with holes the caller has to fill.
 */
export declare interface ThemeChrome {
  background: string
  foreground: string
  surface: string
  border: string
  muted: string
  selection: string
}
