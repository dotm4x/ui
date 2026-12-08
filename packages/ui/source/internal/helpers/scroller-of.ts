/** The closest box around the element that scrolls up and down, if the page is not the one. */
export function scrollerOf(element: HTMLElement): HTMLElement | undefined {
  for (let box = element.parentElement; box; box = box.parentElement) {
    if (
      /auto|scroll/.test(getComputedStyle(box).overflowY) &&
      box.scrollHeight > box.clientHeight
    ) {
      return box === document.documentElement || box === document.body ? undefined : box
    }
  }

  return undefined
}
