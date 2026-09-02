import { daylight } from './daylight';
import { dusk } from './dusk';
import { ember } from './ember';
import { midnight } from './midnight';
import { moss } from './moss';
import { nord } from './nord';
import { paper } from './paper';
import { sea } from './sea';
import type { Theme } from '../types';
export declare function getTheme(name: string): Theme | undefined;
/**
 * The first-party themes.
 *
 * Ten ordinary ones and six built for colour-vision deficiency, and the split
 * is the point of the list rather than a footnote on it. Roughly one man in
 * twelve cannot reliably separate red from green, which is the axis nearly
 * every syntax theme ever published spends its two most important colours on -
 * so a reader with a deficiency does not get a slightly worse version of a
 * theme, they get one where two roles are the same colour.
 *
 * The six are not simulations of what those readers see. They are palettes
 * chosen to stay separated *for* them: blue against amber survives red-green
 * deficiency, teal against magenta survives blue-yellow, and the monochrome
 * pair spends no hue at all and separates by lightness, weight and slope.
 * `test/themes.test.ts` checks that claim by simulating each deficiency and
 * measuring what is left, rather than by asserting the colours were chosen
 * carefully.
 *
 * Anything published elsewhere is one `importTheme` away, which is the other
 * half of the answer and the reason this list does not need to be a hundred.
 */
export declare const themes: Theme[];
/** The six built for colour-vision deficiency, so a picker can group them. */
export declare const accessibleThemes: Theme[];
export * from './daylight';
export * from './deuteranopia-dark';
export * from './deuteranopia-light';
export * from './dusk';
export * from './ember';
export * from './github-dark';
export * from './github-light';
export * from './midnight';
export * from './monochrome-dark';
export * from './monochrome-light';
export * from './moss';
export * from './nord';
export * from './palette';
export * from './paper';
export * from './sea';
export * from './tritanopia-dark';
export * from './tritanopia-light';
