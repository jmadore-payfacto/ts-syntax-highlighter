import type { FlatTokenLines } from './flat-tokens';
/**
 * Handle one request, without knowing what it is running inside.
 *
 * Separated from the message plumbing so it can be tested directly: a test for
 * "a file over the ceiling comes back plain" should not have to start a worker
 * to find out.
 */
export declare function handleTokenize(request: TokenizeRequest): Promise<WorkerResponse>;
/**
 * Wire the protocol to a worker scope.
 *
 * Takes the scope rather than reaching for a global, so this is testable and so
 * the same function serves a browser `Worker`, a Bun worker, and a `MessagePort`
 * without a branch for each.
 */
export declare function serveTokenizer(scope: {
  addEventListener: (type: 'message', listener: (event: { data: unknown }) => void) => void
  postMessage: (message: unknown, transfer?: unknown[]) => void
}): void;
export declare interface TokenizeRequest {
  id: number
  type: 'tokenize'
  language: string
  lines: string[]
  ceiling?: number
}
export declare interface CancelRequest {
  id: number
  type: 'cancel'
}
export type WorkerRequest = TokenizeRequest | CancelRequest;
export type WorkerResponse = | { id: number, type: 'tokens', flat: FlatTokenLines }
  | { id: number, type: 'plain' }
  | { id: number, type: 'error', message: string }
