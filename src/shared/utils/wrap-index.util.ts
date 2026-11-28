/** Keeps an index inside a list of the given length, going round at both ends. */
export function wrapIndex(index: number, length: number): number {
  return length === 0 ? 0 : ((index % length) + length) % length;
}
