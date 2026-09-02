import type { FastTokenLine, Highlighter as IHighlighter, Language, RenderedCode, RenderOptions, SyntaxHighlighterConfig, Theme } from './types';
/**
 * Create a new highlighter instance
 */
export declare function createHighlighter(config?: Partial<SyntaxHighlighterConfig>): Promise<Highlighter>;
export declare class Highlighter implements IHighlighter {
  constructor(config: SyntaxHighlighterConfig);
  highlightSync(code: string, lang: string, options?: RenderOptions): RenderedCode;
  highlight(code: string, lang: string, options?: RenderOptions): Promise<RenderedCode>;
  highlightFast(code: string, lang: string): FastTokenLine[];
  loadLanguage(language: Language): Promise<void>;
  loadTheme(theme: Theme): Promise<void>;
  getSupportedLanguages(): string[];
  getSupportedThemes(): string[];
  clearCache(): void;
  getCacheSize(): number;
}
