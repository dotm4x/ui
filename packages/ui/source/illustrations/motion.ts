import { useEffect, useRef, useState } from 'react'

import { readDuration } from '../internal/helpers/read-duration.js'
import { useMediaQuery } from '../internal/helpers/use-media-query.js'

const lessMotion = '(prefers-reduced-motion: reduce)'

/**
 * Follows the numbers it is given, easing to each new set. This is what makes one shape turn into
 * another and a dimension count while it does.
 */
export function useTween(target: readonly number[]): readonly number[] {
  const reduced = useMediaQuery(lessMotion)
  const key = target.join(' ')
  const [value, setValue] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    const to = key.split(' ').map(Number)
    const from = current.current
    const token = getComputedStyle(document.documentElement).getPropertyValue('--m4x-duration-slow')
    const duration = readDuration(token) ?? 800
    let frame = 0
    let start: number | undefined

    const step = (now: number): void => {
      start ??= now
      const done = reduced ? 1 : Math.min((now - start) / duration, 1)
      // Leaves and arrives softly, so a form turns into the next without a jolt.
      const eased = done < 0.5 ? 4 * done ** 3 : 1 - (2 - 2 * done) ** 3 / 2
      const next = to.map((end, index) => {
        const begin = from[index] ?? end

        return begin + (end - begin) * eased
      })

      current.current = next
      setValue(next)

      if (done < 1) {
        frame = requestAnimationFrame(step)
      }
    }

    frame = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(frame)
    }
  }, [key, reduced])

  return reduced ? target : value
}

/**
 * Walks through steps of the given lengths, over and over, while the drawing moves and is on screen.
 * A drawing that is still shows the step it rests on. Give the returned ref to the drawing.
 */
export function useTimeline(
  durations: readonly number[],
  animate: boolean,
  rest: number,
): [step: number, ref: (node: Element | null) => void] {
  const reduced = useMediaQuery(lessMotion)
  const [step, setStep] = useState(0)
  const [node, setNode] = useState<Element | null>(null)
  const [seen, setSeen] = useState(true)
  const moving = animate && !reduced
  const wait = durations[step]

  useEffect(() => {
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      setSeen(entry?.isIntersecting ?? true)
    })
    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [node])

  useEffect(() => {
    if (!moving || !seen) {
      return undefined
    }

    const timer = setTimeout(() => {
      setStep((previous) => (previous + 1) % durations.length)
    }, wait)

    return () => {
      clearTimeout(timer)
    }
  }, [durations.length, moving, seen, step, wait])

  return [moving ? step : rest, setNode]
}
