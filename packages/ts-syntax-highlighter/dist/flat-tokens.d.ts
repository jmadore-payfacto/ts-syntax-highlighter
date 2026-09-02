/**
 * The typed arrays, for `postMessage`'s transfer list.
 *
 * Transferring rather than copying is the difference between a memcpy and a
 * move, and on a large file it is most of the cost of the hop. The arrays are
 * unusable in the sending thread afterwards, which is exactly right: they have
 * been handed over.
 */
export declare function transferable(flat: FlatTokenLines): ArrayBuffer[];
/**
 * Pack tokenized lines into the flat form.
 *
 * The token *contents* are not stored: they are slices of the line, so keeping
 * both would double the text. Only the boundaries are kept, and `unpackLines`
 * cuts the line back up. That is only sound if the tokens reproduce the line
 * exactly, which is the one property this whole library rests on - so it is
 * checked here rather than assumed, and a line whose tokens do not reproduce it
 * is packed as one plain token instead of being silently corrupted.
 */
export declare function packLines(lines: readonly (readonly FlatToken[])[], sources?: readonly string[]): FlatTokenLines;
/** Cut the flat form back into tokens. The inverse of `packLines`. */
export declare function unpackLines(flat: FlatTokenLines): FlatToken[][];
/** Whether a source is over the ceiling and should render plain. */
export declare function overTokenizeCeiling(source: string | readonly string[], ceiling?: number): boolean;
/** Every line as one plain token. The result over the ceiling, and on failure. */
export declare function plainLines(lines: readonly string[]): FlatToken[][];
/**
 * How much source is worth tokenizing.
 *
 * Above this, the file renders as plain text. A minified bundle on one line is
 * the case: it is a hundred thousand characters of no interest to a reader,
 * tokenizing it is quadratic in some grammars, and the reader would not be able
 * to read the colours anyway. The diff or the file is still shown - the colours
 * are the optional part.
 *
 * In the library rather than in each consumer, so every one of them gives up at
 * the same point instead of inventing its own ceiling or, more often, not
 * having one.
 */
export declare const TOKENIZE_CEILING_CHARS: unknown;
/**
 * Tokens as flat arrays rather than as objects.
 *
 * An object per token is fine for a file and ruinous for a hundred thousand
 * lines. Each `{ type, content }` is an allocation, a shape, and - if the
 * tokens are going through `postMessage` - a structured clone that walks the
 * whole graph. A 100k line file at six tokens a line is 600,000 objects to
 * allocate, clone, and then collect.
 *
 * The flat form is one string per line plus two typed arrays: where each token
 * ends, and what class it is. Typed arrays clone as a memcpy and can be
 * transferred outright, so the cost of moving a tokenized file between threads
 * stops scaling with the token count and starts scaling with the byte count.
 *
 * The object API stays. `unpackLines` is the wrapper, and every consumer that
 * does not care about the difference goes on using it.
 */
/** One line's tokens, in the shape most consumers want. */
export declare interface FlatToken {
  type: string
  content: string
}
export declare interface FlatTokenLines {
  text: string[]
  starts: Uint32Array
  ends: Uint32Array
  types: Uint16Array
  classes: string[]
}
