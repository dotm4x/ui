/**
 * Whether the element stays put while the page scrolls. A popup of such an element must be fixed too:
 * placed in the page, it would scroll away and be put back a frame late.
 */
export function isPinned(target: EventTarget | null): boolean {
  for (let node = target instanceof Element ? target : null; node; node = node.parentElement) {
    const { position } = getComputedStyle(node)

    if (position === 'fixed' || position === 'sticky') {
      return true
    }
  }

  return false
}
