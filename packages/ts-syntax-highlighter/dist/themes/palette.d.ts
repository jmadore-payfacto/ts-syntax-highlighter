import type { Theme, TokenColor } from '../types';
/** Build a full theme from a palette. */
export declare function defineTheme(definition: ThemeDefinition): Theme;
/** The palette roles that carry code, as opposed to the ones that carry chrome. */
export declare const CODE_ROLES: readonly ['foreground', 'comment', 'string', 'number', 'keyword', 'storage', 'function', 'type', 'variable', 'constant', 'tag', 'attribute', 'punctuation', 'operator'];
/**
 * A syntax theme as the twelve colours it actually is.
 *
 * Every theme in this directory maps the same scopes to the same roles, and the
 * three that were written by hand proved it: `nord.ts`, `github-dark.ts` and
 * `github-light.ts` are the same seventeen entries in the same order with
 * different hex values, and the two GitHub ones had already drifted apart in
 * which scopes they covered. A fourth hand-written theme would drift again, and
 * a tenth would guarantee it.
 *
 * So a theme declares its palette and this builds the rest. What is left to
 * choose is the part that is a choice - the colours - and what is shared is the
 * part that is not: which scope is a keyword, and that a comment is italic.
 *
 * The roles are named for what the reader is looking at rather than for a
 * colour, because that is what makes a palette portable: "the colour of a
 * string" survives being rethought and "green" does not.
 */
export declare interface Palette {
  background: string
  foreground: string
  surface: string
  selection: string
  comment: string
  string: string
  number: string
  keyword: string
  storage: string
  function: string
  type: string
  variable: string
  constant: string
  tag: string
  attribute: string
  punctuation: string
  operator: string
}
export declare interface ThemeDefinition {
  name: string
  type: 'dark' | 'light'
  palette: Palette
  description?: string
  styles?: Partial<Record<keyof Palette, string>>
  extra?: TokenColor[]
}
