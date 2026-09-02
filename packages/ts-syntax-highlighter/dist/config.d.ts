import type { SyntaxHighlighterConfig } from './types';
export declare function loadSyntaxHighlighterConfig(): Promise<SyntaxHighlighterConfig>;
/**
 * Get a specific config value
 */
export declare function getConfig<K extends keyof SyntaxHighlighterConfig>(key: K): SyntaxHighlighterConfig[K];
/**
 * Check if verbose mode is enabled
 */
export declare function isVerbose(): boolean;
export declare const defaultConfig: SyntaxHighlighterConfig;
// For backwards compatibility - synchronous access with default fallback
export declare const config: SyntaxHighlighterConfig;
