import { animate } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'

/** How a character changes into another one: its body and what it wears keep the same pace. */
export const reshape: { duration: number; ease: [number, number, number, number] } = {
  duration: 0.45,
  ease: [0.2, 0.8, 0.2, 1],
}

/** The numbers of two alike objects, part of the way from one to the other. */
export function blend<T>(from: T, to: T, progress: number): T {
  if (typeof to === 'number') {
    return (typeof from === 'number' ? from + (to - from) * progress : to) as T
  }

  if (typeof to !== 'object' || to === null) {
    return to
  }

  return Object.fromEntries(
    Object.entries(to).map(([key, value]) => [
      key,
      blend((from as { [key: string]: unknown } | undefined)?.[key], value, progress),
    ]),
  ) as T
}

/** The value, reached smoothly each time it changes. */
export function useTween<T>(value: T, still: boolean): T {
  const key = JSON.stringify(value)
  const [shown, setShown] = useState(value)
  const last = useRef({ key, value })

  useLayoutEffect(() => {
    if (last.current.key === key) {
      return undefined
    }

    // From wherever it got to, if it changed again on the way.
    const from = last.current.value

    last.current = { key, value }

    if (still) {
      setShown(value)

      return undefined
    }

    const run = animate(0, 1, {
      ...reshape,
      onUpdate: (progress) => {
        last.current.value = blend(from, value, progress)
        setShown(last.current.value)
      },
    })

    return () => {
      run.stop()
    }
  }, [key, still])

  return shown
}
