import type { RenderedCode, RenderOptions, Theme, TokenLine } from './types';
/**
 * Render code with dual theme support (light and dark)
 *
 * The two themes render the same markup - same tokens, same scopes, same
 * classes - so the light pass's `html` describes both. What differs is which
 * stylesheet is active: both renders run in `colorViaClass` mode so neither
 * bakes a color into `style="..."` (which no later selector could override),
 * then the dark stylesheet is rescoped under `selector` and left to override
 * the light one, which stays the page's unscoped default.
 */
export declare function renderDualTheme(tokens: TokenLine[], options: DualThemeOptions): RenderedCode;
export declare interface DualThemeOptions extends RenderOptions {
  lightTheme: Theme
  darkTheme: Theme
  selector?: string
}
/**
 * Create a dual theme renderer
 */
export declare class DualThemeRenderer {
  constructor(lightTheme: Theme, darkTheme: Theme, selector?: string);
  render(tokens: TokenLine[], options?: RenderOptions): RenderedCode;
}
