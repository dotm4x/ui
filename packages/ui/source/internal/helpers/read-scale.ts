/**
 * How much an ancestor scales an element, such as a zoomed canvas. Positions read from the screen
 * are that much larger or smaller than the ones the element is styled with.
 */
export function readScale(element: HTMLElement): number {
  const scale =
    element.offsetWidth > 0 ? element.getBoundingClientRect().width / element.offsetWidth : 1

  // `offsetWidth` is a whole number: a hair off one is no scale, and neither is a hidden element.
  return scale > 0 && Math.abs(scale - 1) > 0.01 ? scale : 1
}
