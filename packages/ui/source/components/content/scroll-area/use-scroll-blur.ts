import { type RefObject, useEffect } from 'react'

// The strongest blur an item reaches, from the theme.
const blur = 'var(--m4x-blur-subtle)'
const shrink = 0.03
/** How far past the edge size an item starts to blur, as a share of that size. */
const reach = 1.75

const inUse = ':focus-visible, [data-highlighted]'

const clamp = (value: number): number => Math.min(1, Math.max(0, value))
const smooth = (value: number): number => value * value * (3 - 2 * value)

// A group has its children one under the other; a row has them side by side.
function isStack(element: Element): boolean {
  const children = Array.from(element.children) as HTMLElement[]

  return (
    children.length > 1 &&
    children.every((child, index) => {
      const before = children[index - 1]

      return !before || child.offsetTop >= before.offsetTop + before.offsetHeight
    })
  )
}

/**
 * The things to blur one by one: what the content holds, and for a group taller than the reach of
 * the effect, what the group holds in turn. So lists of groups blur row by row.
 */
export function itemsOf(viewport: HTMLElement, tallest: number): HTMLElement[] {
  let parent: Element = viewport

  while (parent.children.length === 1 && parent.firstElementChild?.children.length) {
    parent = parent.firstElementChild
  }

  const split = (element: Element): HTMLElement[] => {
    if (!(element instanceof HTMLElement)) {
      return []
    }

    // A wrapper around a single group is looked through.
    const only = element.children.length === 1 ? element.firstElementChild : null

    if (element.offsetHeight > tallest && (isStack(element) || (only && isStack(only)))) {
      return Array.from(element.children).flatMap(split)
    }

    return [element]
  }

  return Array.from(parent.children).flatMap(split)
}

/** How much of an item at `center` is lost to the edges of one axis, from `0` to `1`. */
export function depthAt(
  center: number,
  length: number,
  scrolled: number,
  hidden: number,
  size: number,
): number {
  if (hidden <= 1 || size <= 0) {
    return 0
  }

  // An edge comes in over the first half of its size scrolled away from it.
  const near = (distance: number): number => smooth(clamp(1 - distance / (size * reach)))

  return Math.max(
    near(center) * clamp(scrolled / (size / 2)),
    near(length - center) * clamp((hidden - scrolled) / (size / 2)),
  )
}

/**
 * Blurs and shrinks the items of a scroll viewport the closer they are to an edge with more
 * content past it. After ScrollFade of Animate UI.
 */
export function useScrollBlur(viewport: RefObject<HTMLElement | null>, enabled: boolean): void {
  useEffect(() => {
    const element = viewport.current

    if (!element || !enabled) {
      return undefined
    }

    const still =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : undefined
    const touched = new Set<HTMLElement>()
    let frame = 0

    const paint = (): void => {
      frame = 0
      // The stylesheet puts the edge size here, where the browser turns it into pixels.
      const size = Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0
      const box = element.getBoundingClientRect()
      const hiddenX = element.scrollWidth - element.clientWidth
      const hiddenY = element.scrollHeight - element.clientHeight

      // Every position is read before the first style is written.
      const depths = itemsOf(element, size * reach).map((item) => {
        const rect = item.getBoundingClientRect()

        // What people are on stays sharp, wherever the scrolling left it.
        if (item.matches(inUse) || item.querySelector(inUse)) {
          return [item, 0] as const
        }

        return [
          item,
          Math.max(
            depthAt(
              rect.left + rect.width / 2 - box.left,
              element.clientWidth,
              Math.abs(element.scrollLeft),
              hiddenX,
              size,
            ),
            depthAt(
              rect.top + rect.height / 2 - box.top,
              element.clientHeight,
              element.scrollTop,
              hiddenY,
              size,
            ),
          ),
        ] as const
      })

      for (const [item, depth] of depths) {
        if (depth > 0.001) {
          item.style.filter = `blur(calc(${blur} * ${depth.toFixed(3)}))`
          item.style.scale = still?.matches ? '' : String(1 - shrink * depth)
          touched.add(item)
        } else if (touched.delete(item)) {
          item.style.filter = ''
          item.style.scale = ''
        }
      }
    }

    const schedule = (): void => {
      frame ||= requestAnimationFrame(paint)
    }

    schedule()
    element.addEventListener('scroll', schedule, { passive: true })
    const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(schedule)
    resize?.observe(element)
    const mutation = new MutationObserver(schedule)
    mutation.observe(element, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('scroll', schedule)
      resize?.disconnect()
      mutation.disconnect()

      for (const item of touched) {
        item.style.filter = ''
        item.style.scale = ''
      }
    }
  }, [viewport, enabled])
}
