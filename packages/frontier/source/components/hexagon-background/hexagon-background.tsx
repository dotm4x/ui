import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { CanvasLayer, type Scene } from '../../internal/primitives/backdrop/canvas-layer.js'
import { token } from '../../internal/primitives/backdrop/colors.js'

import type { HexagonBackgroundProps } from './types.js'

export type { HexagonBackgroundProps } from './types.js'

const corners = Array.from({ length: 6 }, (_, index) => {
  const angle = (Math.PI / 3) * index + Math.PI / 6

  return [Math.cos(angle), Math.sin(angle)] as const
})

const hexagon: Scene = () => {
  // How lit each cell the pointer went over still is.
  const glow = new Map<string, number>()

  return ({ context, width, height, time, delta, pointer, colors, size = 28 }) => {
    const radius = Math.max(8, size)
    const across = Math.sqrt(3) * radius
    const down = 1.5 * radius
    const now = performance.now()
    context.fillStyle = colors[0] ?? 'currentColor'
    context.strokeStyle = context.fillStyle

    for (let row = 0; row * down < height + radius; row += 1) {
      for (let column = 0; column * across < width + across; column += 1) {
        const x = column * across + (row % 2) * (across / 2)
        const y = row * down
        const key = `${String(row)} ${String(column)}`
        // A cell holds the pointer when its middle is the closest one.
        const under = pointer.inside && Math.hypot(pointer.x - x, pointer.y - y) < across / 2
        // Held still, nothing fades, so nothing is left behind either.
        const fading = delta > 0 ? Math.max(0, (glow.get(key) ?? 0) - delta * 1.6) : 0
        const level = under ? 1 : fading
        glow.set(key, level)

        const wave = pointer.presses.reduce((most, press) => {
          const age = (now - press.at) / 1000
          const off = (Math.hypot(press.x - x, press.y - y) - age * 320) / 30

          return Math.max(most, Math.exp(-off * off - age * 1.6))
        }, 0)
        // Now and then one lights up on its own.
        const idle = Math.max(0, Math.sin(time * 0.5 + row * 12.9 + column * 78.2) - 0.96) * 2

        context.beginPath()

        for (const [dx, dy] of corners) {
          context.lineTo(x + dx * (radius - 2), y + dy * (radius - 2))
        }

        context.closePath()
        context.globalAlpha = 0.2 + 0.3 * Math.max(level, wave)
        context.stroke()
        context.globalAlpha = Math.min(0.3, 0.14 * level + 0.2 * wave + idle)
        context.fill()
      }
    }
  }
}

const palette = [token('text')]

/** A grid of hexagons that light up under the pointer. */
export const HexagonBackground = forwardRef<HTMLDivElement, HexagonBackgroundProps>(
  function HexagonBackground({ className, colors, speed, interactive, size, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-hexagon-background', className)}
        layer={
          <CanvasLayer
            scene={hexagon}
            palette={palette}
            colors={colors}
            speed={speed}
            interactive={interactive}
            size={size}
          />
        }
      />
    )
  },
)
