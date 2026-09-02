// Core Configuration
export declare interface SyntaxHighlighterConfig {
  verbose: boolean
  theme: string | Theme
  defaultLanguage?: string
  cache?: boolean
  plugins?: Plugin[]
}
// Token Types
export declare interface Token {
  type: string
  content: string
  scopes: string[]
  line: number
  offset: number
  dimmed?: boolean
  blurred?: boolean
  highlighted?: boolean
  highlightColor?: string
  emphasized?: boolean
  link?: string
}
export declare interface TokenLine {
  tokens: Token[]
  line: number
}
// Fast mode tokens (minimal overhead)
export declare interface FastToken {
  type: string
  content: string
}
export declare interface FastTokenLine {
  tokens: FastToken[]
}
// Grammar Types
export declare interface Grammar {
  name: string
  scopeName: string
  patterns: GrammarPattern[]
  repository?: Record<string, GrammarRule>
  injections?: Record<string, GrammarRule>
  keywords?: KeywordTable
  fastPaths?: boolean
  wordSuffixes?: WordSuffixRule[]
  stringQuotes?: string
  reservedPunctuation?: string
}
/**
 * A word renamed by the character after it. See `Grammar.wordSuffixes`.
 */
export declare interface WordSuffixRule {
  follows: string
  scope: string
  unless?: string
  consume?: boolean
}
export declare interface KeywordTable {
  [keyword: string]: string
}
export declare interface GrammarPattern {
  match?: string
  begin?: string
  end?: string
  name?: string
  contentName?: string
  captures?: Record<string, { name: string }>
  beginCaptures?: Record<string, { name: string }>
  endCaptures?: Record<string, { name: string }>
  patterns?: GrammarPattern[]
  include?: string
}
export declare interface GrammarRule {
  name?: string
  match?: string
  begin?: string
  end?: string
  patterns?: GrammarPattern[]
  captures?: Record<string, { name: string }>
  beginCaptures?: Record<string, { name: string }>
  endCaptures?: Record<string, { name: string }>
  contentName?: string
}
// Theme Types
export declare interface Theme {
  name: string
  type: 'light' | 'dark'
  colors: ThemeColors
  tokenColors: TokenColor[]
  description?: string
}
export declare interface ThemeColors {
  'editor.background': string
  'editor.foreground': string
  'editor.lineHighlightBackground'?: string
  'editor.selectionBackground'?: string
  [key: string]: string | undefined
}
export declare interface TokenColor {
  name?: string
  scope: string | string[]
  settings: TokenSettings
}
export declare interface TokenSettings {
  foreground?: string
  background?: string
  fontStyle?: string
}
// Language Support
export declare interface Language {
  id: string
  name: string
  aliases?: string[]
  extensions?: string[]
  grammar: Grammar
}
/**
 * A language listed without its grammar attached.
 *
 * The point of the split: answering "what language is `src/main.rs`" needs the
 * extension table and nothing else, and a browser bundle should not carry forty
 * eight grammars to answer it. `load()` fetches exactly the one that was asked
 * for, and `resolveGrammar` in `lazy.ts` caches the result.
 */
export declare interface LanguageDescriptor {
  id: string
  name: string
  aliases: string[]
  extensions: string[]
  scopeName: string
  load: () => Promise<Grammar>
}
/**
 * Where a tokenizer is, part way through a document.
 *
 * Serializable on purpose. Two things depend on that: tokenizing in a worker,
 * which has to post the state across a boundary that cannot carry a RegExp or a
 * reference into a grammar; and tokenizing a diff hunk, which starts at line
 * four hundred of a file and would otherwise have no idea whether line four
 * hundred is inside a block comment.
 *
 * Restoring a state into a different grammar is refused rather than producing
 * confidently wrong output, which is why `scopeName` is carried.
 */
export declare interface TokenizerState {
  scopeName: string
  frames: TokenizerStateFrame[]
}
export declare interface TokenizerStateFrame {
  scopes: string[]
  pattern: string | null
  raw?: boolean
  end?: string
}
// Renderer Types
export declare interface RenderOptions {
  lineNumbers?: boolean
  highlightLines?: number[]
  theme?: string | Theme
  lang?: string
  inline?: boolean
  focusLines?: number[]
  dimLines?: number[]
  addedLines?: number[]
  removedLines?: number[]
  annotations?: LineAnnotation[]
  showCopyButton?: boolean
  lineTransformers?: LineTransformer[]
  tokensTransformers?: TokenTransformer[]
  colorViaClass?: boolean
}
export declare interface RenderedCode {
  html: string
  css?: string
  tokens: TokenLine[]
  ansi?: string
}
export declare interface LineAnnotation {
  line: number
  text: string
  type?: 'info' | 'warning' | 'error' | 'success'
  position?: 'above' | 'below' | 'inline'
}
export declare interface LineTransformer {
  name: string
  transform: (line: string, lineNumber: number) => string
}
export declare interface TokenTransformer {
  name: string
  shouldTransform: (token: Token) => boolean
  transform: (token: Token) => Token
}
// Plugin System
export declare interface Plugin {
  name: string
  languages?: Language[]
  themes?: Theme[]
  transformers?: Transformer[]
  grammars?: Grammar[]
}
export declare interface Transformer {
  name: string
  transform: (tokens: TokenLine[], options?: any) => TokenLine[]
}
// Highlighter Interface
export declare interface Highlighter {
  highlight: (code: string, lang: string, options?: RenderOptions) => Promise<RenderedCode>
  loadLanguage: (language: Language) => Promise<void>
  loadTheme: (theme: Theme) => Promise<void>
  getSupportedLanguages: () => string[]
  getSupportedThemes: () => string[]
}
// Cache Types
export declare interface CacheEntry {
  tokens: TokenLine[]
  timestamp: number
  hash: string
}
export type SyntaxHighlighterOptions = Partial<SyntaxHighlighterConfig>;
