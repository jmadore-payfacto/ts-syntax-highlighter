import type { FastTokenLine, Grammar } from './types';
/**
 * Ultra-fast tokenizer - no scope tracking, minimal allocations
 * Targets highlight.js-level performance on small files
 */
export declare interface FastTokenizerOptions {
  preserveWhitespace?: boolean
}
export declare class FastTokenizer {
  constructor(grammar: Grammar, options?: FastTokenizerOptions);
  tokenize(code: string, startOpen?: 'block' | 'html' | null): FastTokenLine[];
  getOpenComment(): 'block' | 'html' | null;
}
