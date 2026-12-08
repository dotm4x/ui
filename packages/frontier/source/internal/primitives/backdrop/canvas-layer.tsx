import { type ReactElement, useEffect, useLayoutEffect, useRef } from 'react'

import { readColors, rgb } from './colors.js'
import { type Pointer, trackPointer } from './pointer.js'
import type { LayerOptions } from './types.js'
import { animateFrames, useOnScreen } from './use-frames.js'

type CanvasOptions = LayerOptions & {
  /** How many things the scene draws. */
  count?: number | undefined
  /** How large each of them is, in pixels. */
  size?: number | undefined
}

/** What a canvas background is given to draw one frame. */
export interface Frame {
  context: CanvasRenderingContext2D
  width: number
  height: number
  time: number
  delta: number
  pointer: Pointer
  /** The colors of the background, as CSS writes them. */
  colors: string[]
  count?: number | undefined
  size?: number | undefined
}

/** Makes the drawing of one background: what it keeps between frames lives in the closure. */
export type Scene = () => (frame: Frame) => void

/** Draws a scene over its background, only while it is on screen. */
export function CanvasLayer({ scene, ...options }: CanvasOptions & { scene: Scene }): ReactElement {
  const ref = useRef<HTMLSpanElement>(null)
  const onScreen = useOnScreen(ref)
  const latest = useRef(options)

  useLayoutEffect(() => {
    latest.current = options
  })

  useEffect(() => {
    const host = ref.current

    if (!host || !onScreen) {
      return undefined
    }

    const canvas = host.appendChild(host.ownerDocument.createElement('canvas'))
    const context = canvas.getContext('2d')

    if (!context) {
      return () => {
        canvas.remove()
      }
    }

    const draw = scene()
    const { pointer, stop } = trackPointer(canvas)
    const still: Pointer = { x: -1e4, y: -1e4, inside: false, presses: [] }
    let colors: string[] = []
    let read = 0
    let clock = 0

    const end = animateFrames((time, delta) => {
      const { palette, colors: picks, speed = 1, interactive = true, count, size } = latest.current
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      clock += delta * speed

      if (
        canvas.width !== Math.round(width * scale) ||
        canvas.height !== Math.round(height * scale)
      ) {
        canvas.width = Math.round(width * scale)
        canvas.height = Math.round(height * scale)
      }

      if (colors.length === 0 || time - read > 0.25) {
        colors = readColors(host, palette, picks).picks.map(rgb)
        read = time
      }

      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.clearRect(0, 0, width, height)
      draw({
        context,
        width,
        height,
        time: clock,
        delta: delta * speed,
        pointer: interactive ? pointer : still,
        colors,
        count,
        size,
      })
    })

    return () => {
      end()
      stop()
      canvas.remove()
    }
  }, [onScreen, scene])

  return <span ref={ref} className="frontier-backdrop__draw" />
}
