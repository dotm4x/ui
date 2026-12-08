const anchors = new WeakMap<Element, ReturnType<typeof create>>()

function create(element: Element) {
  return {
    contextElement: element,
    getBoundingClientRect() {
      const { x, y, width, height } = element.getBoundingClientRect()
      const nudge = getComputedStyle(element).getPropertyValue('translate').split(' ')[1]
      const top = y - (Number.parseFloat(nudge ?? '') || 0)

      return { x, y: top, width, height, top, left: x, right: x + width, bottom: top + height }
    },
  }
}

/**
 * An anchor that stays where the element rests, so a popup does not jump with the nudge of a press.
 * The same object for the same element, or the positioner would take it for a new anchor each time.
 */
export function atRest(element: Element | null | undefined): ReturnType<typeof create> | null {
  if (!element) {
    return null
  }

  const anchor = anchors.get(element) ?? create(element)
  anchors.set(element, anchor)

  return anchor
}
