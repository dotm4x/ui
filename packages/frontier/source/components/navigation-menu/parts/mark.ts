/** Marks the item under the pointer or with the focus, for the highlight to travel to. */
export function mark(container: HTMLElement, target: EventTarget | null, items: string): void {
  const item = target instanceof Element ? target.closest(items) : null

  for (const each of container.querySelectorAll(items)) {
    each.toggleAttribute('data-highlighted', each === item)
  }
}
