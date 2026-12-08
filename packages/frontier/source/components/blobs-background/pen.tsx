import { type ReactElement, useEffect, useRef } from 'react'

import { animateFrames, useOnScreen } from '../../internal/primitives/backdrop/use-frames.js'
import { Character } from '../avatar/character/character.js'

import { type Body, stepBodies } from './helpers/step-bodies.js'
import type { BlobsOptions } from './types.js'

/** The box the characters live in. They are moved by hand, so React does not render each frame. */
export function Pen({
  seeds,
  expression,
  accessories,
  cast,
  gravity = 1,
  speed = 1,
  interactive = true,
}: BlobsOptions & { seeds: readonly string[] }): ReactElement {
  const ref = useRef<HTMLSpanElement>(null)
  const bodies = useRef<Body[]>([])
  const onScreen = useOnScreen(ref)

  useEffect(() => {
    const pen = ref.current
    const root = pen?.closest<HTMLElement>('.frontier-backdrop')

    if (!pen || !root || !onScreen) {
      return undefined
    }

    const blobs = Array.from(pen.children) as HTMLElement[]
    let held: Body | undefined
    let last = { x: 0, y: 0, at: 0 }

    const place = (event: PointerEvent): { x: number; y: number } => {
      const box = pen.getBoundingClientRect()

      return { x: event.clientX - box.left, y: event.clientY - box.top }
    }

    const grab = (event: PointerEvent): void => {
      const point = place(event)
      held = bodies.current.find(
        (body) => Math.hypot(body.x - point.x, body.y - point.y) < body.radius,
      )

      if (held) {
        // Dragging one must not select the text over it.
        event.preventDefault()
        Object.assign(held, { held: true, vx: 0, vy: 0 })
        last = { ...point, at: performance.now() }
      }
    }

    const drag = (event: PointerEvent): void => {
      if (!held) {
        return
      }

      const point = place(event)
      const now = performance.now()
      const seconds = Math.max(0.008, (now - last.at) / 1000)

      // The speed of the hand is the speed it is thrown at.
      Object.assign(held, point, {
        vx: (point.x - last.x) / seconds,
        vy: (point.y - last.y) / seconds,
      })
      last = { ...point, at: now }
    }

    const drop = (): void => {
      if (held) {
        held.held = false
        held = undefined
      }
    }

    // shortcut: on touch a drag also scrolls the page; set `touch-action` per blob if it matters.
    if (interactive) {
      root.addEventListener('pointerdown', grab)
    }

    window.addEventListener('pointermove', drag)
    window.addEventListener('pointerup', drop)
    window.addEventListener('pointercancel', drop)

    const end = animateFrames((_, delta) => {
      const width = pen.clientWidth
      const height = pen.clientHeight

      bodies.current = blobs.map(
        (blob, index) =>
          bodies.current[index] ?? {
            x: ((index + 0.5) / blobs.length) * width,
            y: Math.random() * height * 0.5,
            vx: (Math.random() - 0.5) * 160,
            vy: 0,
            radius: blob.offsetWidth / 2,
            held: false,
          },
      )
      stepBodies(bodies.current, width, height, delta * speed, gravity)
      bodies.current.forEach((body, index) => {
        const blob = blobs[index]

        if (blob) {
          blob.style.transform = `translate(${String(body.x - body.radius)}px, ${String(body.y - body.radius)}px)`
        }
      })
    })

    return () => {
      end()
      drop()
      root.removeEventListener('pointerdown', grab)
      window.removeEventListener('pointermove', drag)
      window.removeEventListener('pointerup', drop)
      window.removeEventListener('pointercancel', drop)
    }
  }, [gravity, interactive, onScreen, seeds, speed])

  return (
    <span ref={ref} className="frontier-backdrop__draw">
      {seeds.map((seed, index) => (
        <span
          key={seed}
          className="frontier-blobs-background__blob"
          // Not all the same size, or they stack like coins.
          style={{ width: `${String(2.75 + (index % 3) * 0.75)}rem` }}
        >
          <Character
            animated
            accessories={accessories}
            cast={cast}
            expression={expression}
            lookAt={interactive ? 'pointer' : undefined}
            seed={seed}
          />
        </span>
      ))}
    </span>
  )
}
