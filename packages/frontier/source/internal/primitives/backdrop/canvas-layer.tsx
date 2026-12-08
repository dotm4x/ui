import { type ReactElement, useEffect, useRef } from 'react'

import { type ThemeColors, themeColors } from './colors.js'
import { type Pointer, trackPointer } from './pointer.js'
import { animateFrames, useOnScreen } from './use-frames.js'

/** What a canvas background is given to draw one frame. */
export interface Frame {
  context: CanvasRenderingContext2D
  width: number
  height: number
  time: number
  delta: number
  pointer: Pointer
  colors: ThemeColors
}

/** Makes the drawing of one background: what it keeps between frames lives in the closure. */
export type Scene = () => (frame: Frame) => void

function Surface({ scene }: { scene: Scene }): ReactElement {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')

    if (!canvas || !context) {
      return undefined
    }

    const draw = scene()
    const { pointer, stop } = trackPointer(canvas)
    let colors = themeColors(canvas.parentElement ?? canvas)
    let read = 0

    const end = animateFrames((time, delta) => {
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      const width = canvas.clientWidth
      const height = canvas.clientHeight

      if (
        canvas.width !== Math.round(width * scale) ||
        canvas.height !== Math.round(height * scale)
      ) {
        canvas.width = Math.round(width * scale)
        canvas.height = Math.round(height * scale)
      }

      if (time - read > 0.5) {
        colors = themeColors(canvas.parentElement ?? canvas)
        read = time
      }

      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.clearRect(0, 0, width, height)
      draw({ context, width, height, time, delta, pointer, colors })
    })

    return () => {
      end()
      stop()
    }
  }, [scene])

  return <canvas ref={ref} />
}

/** Draws a scene over its background, only while it is on screen. */
export function CanvasLayer({ scene }: { scene: Scene }): ReactElement {
  const ref = useRef<HTMLSpanElement>(null)
  const onScreen = useOnScreen(ref)

  return (
    <span ref={ref} className="frontier-backdrop__draw">
      {onScreen && <Surface scene={scene} />}
    </span>
  )
}
