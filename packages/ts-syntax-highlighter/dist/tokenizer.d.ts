import type { Grammar, GrammarPattern, TokenizerState, TokenLine } from './types';
/**
 * The token class a TextMate scope names.
 *
 * Read from the front of the scope, not the back. This used to take the last
 * dot-separated part, which is where the convention puts the *language*: the
 * scope for `const` is `storage.type.ts`, so every keyword in TypeScript was
 * typed `ts`, every keyword in Rust `rust`, and `=` in Rust `rust` as well. A
 * consumer mapping types to colours got one bucket per language instead of one
 * per kind of token, and the sensible ones fell back to plain text.
 *
 * The classes are the ones a stylesheet can reasonably have a colour for, which
 * is also the set `FastTokenizer` emits, so the two tokenizers agree about what
 * a keyword is.
 */
export declare function classifyScope(scopeName: string): string;
/**
 * The characters a pattern can begin with, or null when that cannot be decided.
 *
 * The tokenizer used to try **every** pattern at **every** offset: twelve
 * regular expressions per character for CSS, each carrying a long alternation.
 * That is why `Tokenizer` ran at 4.4 MB/s on CSS and 69 on TypeScript - not a
 * backtracking pattern, as the roadmap guessed, but a linear scan over the
 * whole rule set repeated once per character. TypeScript escaped it because its
 * identifiers, numbers and whitespace are caught by the character fast paths
 * before the loop is reached; CSS spends most of its bytes on punctuation and
 * selectors, which fall straight through to it.
 *
 * So each pattern is asked, once, which characters it could possibly start
 * with, and at each offset only the patterns that claim the current character
 * are tried. **Null is the safe answer**: a pattern whose opening cannot be
 * read is tried at every position, exactly as before. Being wrong in the other
 * direction would silently stop matching something, which is a colour that
 * quietly disappears rather than a test that fails.
 *
 * Only the shapes these grammars actually use are decided - a literal, an
 * escaped literal, a character class, an alternation of any of those, with an
 * optional `\b` in front. Anything cleverer answers null.
 */
export declare function patternFirstChars(source: string): Set<number> | null;
/**
 * The word list of a `\b(one|two)\b` pattern, when that is all it is.
 *
 * Deliberately narrow. Every alternative has to be plain word characters, so
 * the set can be looked up against an identifier read with the character table
 * and mean exactly what `\b` meant. A hyphenated alternative - `font-family` -
 * disqualifies the whole pattern, because `\b` does not treat a hyphen as part
 * of a word and a set keyed on `font` would match the wrong thing.
 */
export declare function patternWordSet(source: string): Set<string> | null;
declare interface ScopeStack {
  scopes: string[]
  rule: GrammarPattern | null
  endPattern?: RegExp
  raw?: boolean
  endSource?: string
}
export declare class Tokenizer {
  constructor(grammar: Grammar);
  tokenizeLine(line: string, lineNumber: number, prevStack?: ScopeStack[]): TokenLine;
  tokenize(code: string): TokenLine[];
  getScopeStack(): ScopeStack[];
  getState(): TokenizerState;
  setState(state: TokenizerState): void;
  initialState(): TokenizerState;
  tokenizeLinesFrom(lines: readonly string[], startState?: TokenizerState, firstLineNumber?: number): { lines: TokenLine[], endState: TokenizerState };
  checkpoints(code: string, interval?: number): Map<number, TokenizerState>;
}
