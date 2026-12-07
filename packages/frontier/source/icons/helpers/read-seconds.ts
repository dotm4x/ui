/** A duration token in seconds, as the element sees it, or the fallback without styles. */
export function readSeconds(element: Element, token: string, fallback: number): number {
  const milliseconds = Number.parseFloat(getComputedStyle(element).getPropertyValue(token))

  return Number.isFinite(milliseconds) ? milliseconds / 1000 : fallback
}
