import type { Language, RenderedCode, RenderOptions, TokenizerState, TokenLine } from './types';
/** The stylesheet for a stream. The same for every chunk, so it is asked for once. */
export declare function streamCSS(options?: StreamOptions): string;
/**
 * Highlight code in chunks.
 *
 * Yields rendered HTML, not the source text. That should not need saying, and
 * does: the previous implementation assigned the theme to an unused variable
 * and yielded `tokens.map(t => t.content).join('')`, which is the input
 * unchanged. Anyone who reached for the obvious function for large files got no
 * highlighting, and no error telling them so.
 */
export declare function highlightStream(code: string, language: Language, options?: StreamOptions): AsyncGenerator<StreamChunk>;
/**
 * Highlight a range of a file, given where the range starts.
 *
 * The primitive a diff needs. A hunk begins at line four hundred, and whether
 * line four hundred sits inside a block comment cannot be worked out from the
 * hunk alone. Hand over the state recorded at the line before it, from
 * `Tokenizer.checkpoints`, and the range highlights exactly as it would inside
 * the whole file.
 *
 * Without a start state the range is tokenized from a clean slate, which is
 * correct for a range starting at line one and a documented approximation
 * anywhere else. That approximation is the honest answer when the surrounding
 * file is not available, which is the case for a patch with no blob behind it.
 */
export declare function highlightRange(lines: readonly string[], language: Language, firstLine: number, startState?: TokenizerState, options?: RenderOptions): { html: string, tokens: TokenLine[], endState: TokenizerState };
/** Render one already-tokenized chunk, so a worker can split the two halves. */
export declare function renderChunk(tokens: TokenLine[], options?: StreamOptions): RenderedCode;
export declare interface StreamChunk {
  html: string
  tokens: TokenLine[]
  firstLine: number
  lineNumber: number
  endState: TokenizerState
  isComplete: boolean
}
export declare interface StreamOptions extends RenderOptions {
  chunkSize?: number
}
/**
 * Process a large file in batches of token lines.
 *
 * The rendering-free half of `highlightStream`, for a caller that produces its
 * own markup, which is what a diff viewer with its own row layout does.
 */
export declare class BatchHighlighter {
  constructor(batchSize?: number);
  *processBatches(lines: readonly string[], language: Language, _options?: RenderOptions): AsyncGenerator<TokenLine[]>;
}
