import { type RefObject, useEffect, useState } from 'react'

/** Whether the element is on screen, so what draws in it can rest, or let go, when it is not. */
export function useOnScreen(ref: RefObject<Element | null>): boolean {
  const [onScreen, setOnScreen] = useState(false)

  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver !== 'function') {
      setOnScreen(true)

      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      setOnScreen(entries.some((entry) => entry.isIntersecting))
    })

    observer.observe(ref.current)

    return () => {
      observer.disconnect()
    }
  }, [ref])

  return onScreen
}

/** Calls `draw` each frame with the seconds gone by. Once, for people who ask for less motion. */
export function animateFrames(draw: (time: number, delta: number) => void): () => void {
  const still =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const start = performance.now()
  let last = start
  let frame = 0

  const step = (now: number): void => {
    draw((now - start) / 1000, Math.min(0.05, (now - last) / 1000))
    last = now

    if (!still) {
      frame = requestAnimationFrame(step)
    }
  }

  frame = requestAnimationFrame(step)

  return () => {
    cancelAnimationFrame(frame)
  }
}
