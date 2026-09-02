import type { Language } from './types';
/**
 * Detect language from code content
 */
export declare function detectLanguage(code: string): Language | undefined;
/**
 * Detect language from file extension
 */
export declare function detectLanguageFromExtension(filename: string): Language | undefined;
/**
 * Detect language from filename or content
 */
export declare function autoDetect(codeOrFilename: string, isFilename?: boolean): Language | undefined;
