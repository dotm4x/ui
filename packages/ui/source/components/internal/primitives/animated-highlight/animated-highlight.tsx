import {
  animate,
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import { type ReactElement, useCallback, useRef } from 'react'

import { durationFast, springHighlight } from '../../../../styles/motion.js'

import { type HighlightUpdate, useAnimatedHighlight } from './use-animated-highlight.js'

import './animated-highlight.css'

/** Props for {@link AnimatedHighlight}. */
export interface AnimatedHighlightProps {
  /** Extra class for component-specific shape, such as corner radii. */
  className?: string | undefined
  /**
   * Morphs the corner radius to match the highlighted item, so circular and
   * rounded items keep their shape while the highlight moves between them.
   */
  followTargetShape?: boolean | undefined
  /** Selects the element that the surface follows. Defaults to the item with `data-highlighted`. */
  selector?: string | undefined
  /** Attributes to watch for a change of target. Defaults to `data-highlighted` and `data-disabled`. */
  attributes?: readonly string[] | undefined
}

/**
 * A single background surface that glides between highlighted items. Render it
 * as the first child of a positioned container that holds the items, and mark
 * the highlighted item with `data-highlighted`.
 */
export function AnimatedHighlight({
  attributes,
  className,
  followTargetShape = false,
  selector,
}: AnimatedHighlightProps): ReactElement {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion() ?? false
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const width = useMotionValue(0)
  const height = useMotionValue(0)
  const radius = useMotionValue(0)
  const topRight = useMotionValue(0)
  const bottomRight = useMotionValue(0)
  const bottomLeft = useMotionValue(0)
  const opacity = useMotionValue(0)
  const borderRadius = useTransform(
    [radius, topRight, bottomRight, bottomLeft],
    (corners: number[]) =>
      corners.every((corner) => corner === corners[0])
        ? `${String(corners[0])}px`
        : corners.map((corner) => `${String(corner)}px`).join(' '),
  )

  const handleUpdate = useCallback(
    ({ bounds, targeted, skipAnimation }: HighlightUpdate) => {
      const instant = prefersReducedMotion || skipAnimation
      const apply = (value: MotionValue<number>, to: number) => {
        if (instant) {
          value.jump(to)
        } else {
          animate(value, to, springHighlight)
        }
      }

      apply(x, bounds?.left ?? 0)
      apply(y, bounds?.top ?? 0)
      apply(width, bounds?.width ?? 0)
      apply(height, bounds?.height ?? 0)
      apply(radius, bounds?.radius ?? 0)
      apply(topRight, bounds?.otherRadii[0] ?? 0)
      apply(bottomRight, bounds?.otherRadii[1] ?? 0)
      apply(bottomLeft, bounds?.otherRadii[2] ?? 0)

      const targetOpacity = targeted ? 1 : 0
      if (instant) {
        opacity.jump(targetOpacity)
      } else {
        animate(opacity, targetOpacity, { duration: durationFast })
      }
    },
    [prefersReducedMotion, x, y, width, height, radius, topRight, bottomRight, bottomLeft, opacity],
  )

  useAnimatedHighlight(ref, handleUpdate, { attributes, selector })

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={['m4x-animated-highlight', className].filter(Boolean).join(' ')}
      style={{
        x,
        y,
        width,
        height,
        opacity,
        ...(followTargetShape && { borderRadius }),
      }}
    />
  )
}
