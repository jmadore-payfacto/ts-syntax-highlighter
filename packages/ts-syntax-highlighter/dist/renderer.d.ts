import type { RenderedCode, RenderOptions, Theme, TokenLine } from './types';
export declare class Renderer {
  constructor(theme: Theme);
  render(tokens: TokenLine[], options?: RenderOptions): RenderedCode;
  renderFragment(tokens: TokenLine[], options?: RenderOptions): string;
  setTheme(theme: Theme): void;
}
