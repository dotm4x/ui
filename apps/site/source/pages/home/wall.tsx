'use client'

import { ScrollArea } from '@rayscale/frontier'
import { type ReactElement, useEffect, useRef } from 'react'

import { columns } from './blocks.tsx'

/** Where the loop starts, past the widest the edge effect gets. */
const edge = 192
/** Pixels a second. */
const speed = 28

function Columns({ copy = false }: { copy?: boolean }): ReactElement[] {
  return columns.map((Column, index) => (
    // The copy only fills the gap while the wall loops, so it is left out of reading and focus.
    <div key={index} className="wall__column" aria-hidden={copy || undefined} inert={copy}>
      <Column />
    </div>
  ))
}

/** Pieces of products built with the real components, sliding by. */
export function Wall(): ReactElement {
  const viewport = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = viewport.current

    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    // Kept apart from `scrollLeft`, which the browser rounds.
    let position = edge
    let last: number | undefined
    let frame = 0
    element.scrollLeft = position

    const step = (time: number): void => {
      const elapsed = Math.min(time - (last ?? time), 64)
      const [first, copy] = [0, columns.length].map(
        (index) => element.querySelectorAll<HTMLElement>('.wall__column')[index],
      )
      last = time

      // Someone scrolled it by hand: go on from there.
      if (Math.abs(element.scrollLeft - position) > 2) {
        position = element.scrollLeft
      }

      // Still while someone types or picks in it. A pointer over it changes nothing.
      if (!element.querySelector(':focus, [aria-expanded="true"]') && first && copy) {
        const period = copy.offsetLeft - first.offsetLeft
        position += (speed * elapsed) / 1000

        // Starts over past the edge effect, so the left side never comes back sharp.
        if (period > 0 && position >= period + edge) {
          position -= period
        }

        element.scrollLeft = position
      }

      frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <ScrollArea
      ref={viewport}
      className="wall"
      aria-label="Examples, working"
      role="region"
      orientation="horizontal"
      edgeEffect="blur"
      // A share of the window, so a phone keeps its middle sharp.
      edgeEffectSize="clamp(2rem, 12vw, 12rem)"
    >
      <div className="wall__track">
        <Columns />
        <Columns copy />
      </div>
    </ScrollArea>
  )
}
