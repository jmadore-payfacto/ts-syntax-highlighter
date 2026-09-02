import { catalog } from './grammars/catalog';
import type { Grammar, LanguageDescriptor } from './types';
/** Every language, as metadata. Cheap: no grammar is loaded. */
export declare function listLanguages(): LanguageDescriptor[];
/** Look a language up by id or alias. */
export declare function findLanguage(idOrAlias: string): LanguageDescriptor | undefined;
/**
 * Guess a language from a file name.
 *
 * Full name first, because `Dockerfile` and `Makefile` have no extension and a
 * `.lock` file is not the language its extension suggests. Then the longest
 * matching extension, so `.d.ts` beats `.ts` when a grammar claims it.
 */
export declare function findLanguageForFilename(filename: string): LanguageDescriptor | undefined;
/**
 * Load one grammar, once.
 *
 * Returns undefined for a language that is not in the catalog rather than
 * throwing: "we do not have a grammar for this" is an ordinary answer for a
 * file browser, and the caller renders it as plain text.
 */
export declare function resolveGrammar(idOrAlias: string): Promise<Grammar | undefined>;
/** Load several grammars at once, skipping any that are not in the catalog. */
export declare function resolveGrammars(idsOrAliases: readonly string[]): Promise<Map<string, Grammar>>;
/**
 * A grammar that is already loaded, or undefined.
 *
 * The synchronous path, for a caller that has preloaded what it needs and must
 * not await inside a render loop.
 */
export declare function loadedGrammar(idOrAlias: string): Grammar | undefined;
/** Whether every one of these is loaded and can be used synchronously. */
export declare function grammarsLoaded(idsOrAliases: readonly string[]): boolean;
/** Drop cached grammars. Mainly for tests and for a long-lived worker under memory pressure. */
export declare function clearGrammarCache(): void;
export { catalog };
