import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { CanvasLayer, type Scene } from '../../internal/primitives/backdrop/canvas-layer.js'

import type { FirefliesBackgroundProps } from './types.js'

export type { FirefliesBackgroundProps } from './types.js'

const fireflies: Scene = () => {
  let flies: { x: number; y: number; vx: number; vy: number; phase: number }[] = []

  return ({ context, width, height, time, delta, pointer, colors, count: wanted }) => {
    const count = wanted ?? Math.min(60, Math.round((width * height) / 9000))

    if (flies.length !== count) {
      flies = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const glow = colors[0] ?? 'currentColor'
    context.fillStyle = glow
    context.shadowColor = glow

    for (const fly of flies) {
      fly.vx += Math.cos(time * 0.7 + fly.phase * 3) * 30 * delta
      fly.vy += Math.sin(time * 0.9 + fly.phase * 5) * 30 * delta

      const dx = fly.x - pointer.x
      const dy = fly.y - pointer.y
      const distance = Math.hypot(dx, dy) || 1

      if (pointer.inside && distance < 110) {
        fly.vx += (dx / distance) * (110 - distance) * 12 * delta
        fly.vy += (dy / distance) * (110 - distance) * 12 * delta
      }

      fly.vx *= 1 - 1.4 * delta
      fly.vy *= 1 - 1.4 * delta
      fly.x = (fly.x + fly.vx * delta + width) % width
      fly.y = (fly.y + fly.vy * delta + height) % height

      context.globalAlpha = 0.35 + 0.65 * Math.max(0, Math.sin(time * 1.8 + fly.phase))
      context.shadowBlur = 14
      context.beginPath()
      context.arc(fly.x, fly.y, 2.4, 0, Math.PI * 2)
      context.fill()
    }

    context.shadowBlur = 0
  }
}

const palette = ['color-mix(in srgb, var(--frontier-color-success), #ffd000 55%)']

/** Fireflies that wander and flee the pointer. */
export const FirefliesBackground = forwardRef<HTMLDivElement, FirefliesBackgroundProps>(
  function FirefliesBackground({ className, colors, speed, interactive, count, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-fireflies-background', className)}
        layer={
          <CanvasLayer
            scene={fireflies}
            palette={palette}
            colors={colors}
            speed={speed}
            interactive={interactive}
            count={count}
          />
        }
      />
    )
  },
)
