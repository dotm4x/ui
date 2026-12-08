/**
 * A style that keeps an indicator inside its container while its width is still on the way. Its
 * position follows a drag at once, so a wider size left over from the item before would stick out
 * past the end. `end` is how wide the container is, and `left` where the indicator is going.
 */
export function holdInside(end: number, left: number): { translate: string } {
  // A percentage in `translate` is of the indicator itself, as wide as it is on this frame.
  return { translate: end > 0 ? `min(0px, calc(${String(end - left)}px - 100%))` : 'none' }
}
