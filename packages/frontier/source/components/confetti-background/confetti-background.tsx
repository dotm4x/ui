import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { CanvasLayer, type Scene } from '../../internal/primitives/backdrop/canvas-layer.js'
import { rgb } from '../../internal/primitives/backdrop/colors.js'

import type { ConfettiBackgroundProps } from './types.js'

export type { ConfettiBackgroundProps } from './types.js'

interface Piece {
  x: number
  y: number
  vx: number
  vy: number
  spin: number
  turn: number
  tint: number
}

function burst(x: number, y: number): Piece[] {
  return Array.from({ length: 70 }, (_, index) => {
    const angle = Math.random() * Math.PI * 2
    const speed = 60 + Math.random() * 260

    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 180,
      spin: Math.random() * Math.PI,
      turn: (Math.random() - 0.5) * 14,
      tint: index % 4,
    }
  })
}

const confetti: Scene = () => {
  let pieces: Piece[] = []
  let seen = 0
  let welcomed = false

  return ({ context, width, height, delta, pointer, colors }) => {
    if (!welcomed && width > 0) {
      pieces = burst(width / 2, height * 0.55)
      welcomed = true
    }

    for (const press of pointer.presses) {
      if (press.at > seen) {
        pieces.push(...burst(press.x, press.y))
        seen = press.at
      }
    }

    pieces = pieces.filter((piece) => piece.y < height + 20)

    const tints = [colors.info, colors.success, colors.danger, colors.text].map(rgb)

    for (const piece of pieces) {
      // Paper falls slowly: the air holds it back.
      piece.vx *= 1 - 1.5 * delta
      piece.vy = piece.vy * (1 - 1.5 * delta) + 320 * delta
      piece.x += piece.vx * delta
      piece.y += piece.vy * delta
      piece.spin += piece.turn * delta

      context.save()
      context.translate(piece.x, piece.y)
      context.rotate(piece.spin)
      context.fillStyle = tints[piece.tint] ?? 'currentColor'
      context.fillRect(-4, -2.5 * Math.cos(piece.spin * 2), 8, 5 * Math.cos(piece.spin * 2))
      context.restore()
    }
  }
}

/** Confetti that bursts wherever you press. */
export const ConfettiBackground = forwardRef<HTMLDivElement, ConfettiBackgroundProps>(
  function ConfettiBackground({ className, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-confetti-background', className)}
        layer={<CanvasLayer scene={confetti} />}
      />
    )
  },
)
