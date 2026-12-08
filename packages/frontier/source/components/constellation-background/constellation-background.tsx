import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { CanvasLayer, type Scene } from '../../internal/primitives/backdrop/canvas-layer.js'
import { rgb } from '../../internal/primitives/backdrop/colors.js'

import type { ConstellationBackgroundProps } from './types.js'

export type { ConstellationBackgroundProps } from './types.js'

const reach = 110

const constellation: Scene = () => {
  let dots: { x: number; y: number; vx: number; vy: number }[] = []

  return ({ context, width, height, delta, pointer, colors }) => {
    // One point for each patch of room, so a small background is not crowded.
    const count = Math.min(140, Math.round((width * height) / 5500))

    if (dots.length !== count) {
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 24,
        vy: (Math.random() - 0.5) * 24,
      }))
    }

    const ink = rgb(colors.text)
    context.fillStyle = ink
    context.strokeStyle = ink

    dots.forEach((dot, index) => {
      dot.x = (dot.x + dot.vx * delta + width) % width
      dot.y = (dot.y + dot.vy * delta + height) % height

      const dx = pointer.x - dot.x
      const dy = pointer.y - dot.y
      const distance = Math.hypot(dx, dy)

      if (pointer.inside && distance < reach * 1.8 && distance > 30) {
        dot.x += (dx / distance) * 30 * delta
        dot.y += (dy / distance) * 30 * delta
      }

      context.globalAlpha = 0.6
      context.beginPath()
      context.arc(dot.x, dot.y, 1.8, 0, Math.PI * 2)
      context.fill()

      const others = pointer.inside ? [...dots.slice(index + 1), pointer] : dots.slice(index + 1)

      for (const other of others) {
        const length = Math.hypot(other.x - dot.x, other.y - dot.y)

        if (length < reach) {
          context.globalAlpha = (1 - length / reach) * 0.35
          context.beginPath()
          context.moveTo(dot.x, dot.y)
          context.lineTo(other.x, other.y)
          context.stroke()
        }
      }
    })
  }
}

/** Points joined by lines, drawn to the pointer. */
export const ConstellationBackground = forwardRef<HTMLDivElement, ConstellationBackgroundProps>(
  function ConstellationBackground({ className, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-constellation-background', className)}
        layer={<CanvasLayer scene={constellation} />}
      />
    )
  },
)
