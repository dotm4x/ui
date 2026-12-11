import './smooth-change.css'

const smooth = 'smooth-change'
const timers = new WeakMap<Element, ReturnType<typeof setTimeout>>()

/**
 * Call before a change of theme: it turns transitions on under an element for a moment, so they
 * never fight the components' own motion or slow a color drag. Adding the class in an effect is too
 * late, as the children's layout effects already make the browser compute the new styles.
 */
export function smoothChange(element: Element | null): void {
  if (!element) {
    return
  }

  element.classList.add(smooth)
  clearTimeout(timers.get(element))
  timers.set(
    element,
    setTimeout(() => {
      element.classList.remove(smooth)
    }, 300),
  )
}
