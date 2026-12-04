'use client'

import { animate, useReducedMotion } from 'motion/react'
import { forwardRef, useEffect, useRef, useState } from 'react'

import { AnimatedIcon } from './animated-icon.js'
import { drawMorph, planMorph, readStrokes, type TStroke } from './helpers/auto-morph.js'
import { mergeRefs } from './helpers/merge-refs.js'
import { readSeconds } from './helpers/read-seconds.js'
import type { TIconAnimation, TIconMorph, TIconNode, TMorphIconProps } from './types.js'

/** Nothing plays while a shape is between two icons. */
const still: TIconAnimation = []

/** The form between two forms: `0` is the first and `1` is the second. */
function mix(from: TIconMorph, to: TIconMorph, progress: number): TIconMorph {
  return from.map((stroke, line) =>
    stroke.map((value, index) => {
      const end = to[line]?.[index] ?? value

      return Math.round((value + (end - value) * progress) * 1000) / 1000
    }),
  )
}

function toNodes(form: TIconMorph): TIconNode {
  return form.map((stroke) => {
    const points = stroke.map(String)
    const pairs = Array.from(
      { length: points.length / 2 },
      (_, index) => `${points[index * 2] ?? ''} ${points[index * 2 + 1] ?? ''}`,
    )

    return ['path', { d: `M${pairs.join('L')}` }]
  })
}

/** What is on screen while one icon becomes another: a form written by hand, or measured lines. */
type TBetween = { form: TIconMorph } | { strokes: TStroke[] }

/**
 * An icon that turns into the next one when `icon` changes, such as play into pause. Two icons with
 * a morph form use it. Any other pair is compared: the same drawing rotated turns, close drawings
 * change shape, and the rest swap, the new icon coming in and playing its own animation.
 */
export const MorphIcon = forwardRef<SVGSVGElement, TMorphIconProps>(function MorphIcon(
  { animate: playing, icon, ...props },
  ref,
) {
  const node = useRef<SVGSVGElement>(null)
  // The icon at rest, and how many came in without changing shape.
  const [rest, setRest] = useState({ icon, swaps: 0, swapped: false })
  const [frame, setFrame] = useState<TIconNode>()
  const current = useRef<TBetween>(undefined)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (icon === rest.icon && !current.current) {
      return undefined
    }

    const settle = (swapped: boolean) => {
      current.current = undefined
      setFrame(undefined)
      setRest(({ swaps }) => ({ icon, swaps: swaps + Number(swapped), swapped }))
    }

    if (reduceMotion) {
      settle(true)
      return undefined
    }

    // A change half way starts from the shape on screen.
    const between = current.current
    const options = {
      type: 'spring',
      visualDuration: node.current
        ? readSeconds(node.current, '--frontier-duration-enter', 0.36)
        : 0,
      bounce: 0.2,
      onComplete: () => {
        settle(false)
      },
    } as const
    let from = rest.icon.morph

    if (between) {
      from = 'form' in between ? between.form : undefined
    }

    const to = icon.morph
    let draw: (progress: number) => void

    if (from && to) {
      draw = (progress) => {
        const form = mix(from, to, progress)

        current.current = { form }
        setFrame(toNodes(form))
      }
    } else {
      const lines =
        between && 'strokes' in between
          ? between.strokes
          : readStrokes(between ? toNodes(between.form) : rest.icon.iconNode)
      const plan = planMorph(lines, readStrokes(icon.iconNode))

      if (plan.kind === 'swap') {
        settle(true)
        return undefined
      }

      draw = (progress) => {
        const { strokes, paths } = drawMorph(plan, progress)

        current.current = { strokes }
        setFrame(paths.map((d) => ['path', { d }]))
      }
    }

    const playback = animate(0, 1, { ...options, onUpdate: draw })

    return () => {
      playback.stop()
    }
  }, [icon, rest.icon, reduceMotion])

  return (
    <AnimatedIcon
      {...props}
      // A new element for an icon that comes in, so that it enters again.
      key={rest.swaps}
      ref={mergeRefs(node, ref)}
      animate={playing ?? (rest.swapped && !frame)}
      data-enter={rest.swapped && !frame ? '' : undefined}
      animation={frame ? still : (rest.icon.animation ?? still)}
      loop={rest.icon.loop}
      iconNode={frame ?? rest.icon.iconNode}
    />
  )
})
