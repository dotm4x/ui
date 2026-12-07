import { type ReactElement, useEffect, useRef } from 'react'

import { durationEnter, easingSpring } from '../../../styles/motion.js'

const rows =
  '[role="option"], [role^="menuitem"], [role="separator"], .frontier-option-group__label'
const duration = durationEnter * 1000
const step = 30
const easing = `cubic-bezier(${easingSpring.join(',')})`
const shift = 6
/** Past this many rows the steps shorten, so a long list does not keep arriving. */
const calm = 10

function stagger(popup: HTMLElement): () => void {
  // Not every DOM, such as jsdom, implements these.
  if (
    typeof popup.animate !== 'function' ||
    (typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    return () => undefined
  }

  const found = Array.from(popup.querySelectorAll<HTMLElement>(rows))
  const wait = found.length > calm ? step * Math.sqrt(calm / found.length) : step
  const from = getComputedStyle(popup).direction === 'rtl' ? -shift : shift
  // Rows set aside widen their list, which must not scroll or show a scrollbar sideways for it.
  const lists = [popup, ...popup.querySelectorAll<HTMLElement>('.frontier-option-list')]
  const hold = (event: Event): void => {
    if (event.target instanceof HTMLElement) {
      event.target.scrollLeft = 0
    }
  }

  for (const list of lists) {
    list.style.overflowX = 'hidden'
  }

  popup.addEventListener('scroll', hold, true)

  const animations = found.map((row, index) =>
    // No opacity at the end: each row lands on its own, such as a disabled one's.
    row.animate(
      [
        {
          opacity: 0,
          filter: 'blur(var(--frontier-blur-subtle))',
          translate: `${String(from)}px 0`,
        },
        { filter: 'blur(0)', translate: '0 0' },
      ],
      { duration, easing, delay: index * wait, fill: 'backwards' },
    ),
  )

  const release = (): void => {
    popup.removeEventListener('scroll', hold, true)

    for (const list of lists) {
      list.style.overflowX = ''
    }
  }

  const timeout = window.setTimeout(release, duration + found.length * wait)

  return () => {
    window.clearTimeout(timeout)
    release()

    for (const animation of animations) {
      animation.cancel()
    }
  }
}

/** Brings the rows of the popup it sits in one after another, each time that popup opens. */
export function StaggerOptions(): ReactElement {
  const marker = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const popup = marker.current?.parentElement

    if (!popup) {
      return undefined
    }

    let open = false
    let stop: (() => void) | undefined

    const check = (): void => {
      const now = popup.hasAttribute('data-open')

      if (now && !open) {
        stop?.()
        stop = stagger(popup)
      }

      open = now
    }

    const observer = new MutationObserver(check)

    observer.observe(popup, { attributeFilter: ['data-open'] })
    check()

    return () => {
      observer.disconnect()
      stop?.()
    }
  }, [])

  return <span ref={marker} hidden />
}
