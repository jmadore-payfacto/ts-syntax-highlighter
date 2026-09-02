import type { Grammar } from './types';
/**
 * Exports a Grammar to TextMate JSON format
 *
 * @example
 * ```ts
 * import { stxGrammar } from './grammars/stx'
 * import { exportToTextMate } from './export-textmate'
 *
 * const tmGrammar = exportToTextMate(stxGrammar)
 * await Bun.write('stx.tmLanguage.json', JSON.stringify(tmGrammar, null, 2))
 * ```
 */
export declare function exportToTextMate(grammar: Grammar): TextMateGrammar;
/**
 * Exports a Grammar to TextMate JSON string
 */
export declare function exportToTextMateString(grammar: Grammar, pretty?: boolean): string;
/**
 * TextMate grammar format for VSCode extensions
 */
export declare interface TextMateGrammar {
  $schema?: string
  name: string
  scopeName: string
  patterns: TextMatePattern[]
  repository?: Record<string, TextMateRule>
}
export declare interface TextMatePattern {
  match?: string
  begin?: string
  end?: string
  name?: string
  contentName?: string
  captures?: Record<string, { name: string }>
  beginCaptures?: Record<string, { name: string }>
  endCaptures?: Record<string, { name: string }>
  patterns?: TextMatePattern[]
  include?: string
}
export declare interface TextMateRule {
  name?: string
  match?: string
  begin?: string
  end?: string
  patterns?: TextMatePattern[]
  captures?: Record<string, { name: string }>
  beginCaptures?: Record<string, { name: string }>
  endCaptures?: Record<string, { name: string }>
  contentName?: string
}
