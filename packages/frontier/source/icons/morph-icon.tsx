'use client'

import { animate, useReducedMotion } from 'motion/react'
import { forwardRef, useEffect, useRef, useState } from 'react'

import { AnimatedIcon } from './animated-icon.js'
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

/**
 * An icon that turns into the next one when `icon` changes, such as play into pause. Icons with a
 * morph form change shape; any other pair fades, and the new icon plays its own animation.
 */
export const MorphIcon = forwardRef<SVGSVGElement, TMorphIconProps>(function MorphIcon(
  { animate: playing, icon, ...props },
  ref,
) {
  const node = useRef<SVGSVGElement>(null)
  // The icon at rest, and whether it took the place of another.
  const [rest, setRest] = useState({ icon, changed: false })
  const [frame, setFrame] = useState<TIconMorph | undefined>(undefined)
  const current = useRef<TIconMorph | undefined>(undefined)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (icon === rest.icon && !current.current) {
      return undefined
    }

    // A change half way starts from the shape on screen.
    const from = current.current ?? rest.icon.morph
    const to = icon.morph

    const settle = () => {
      current.current = undefined
      setFrame(undefined)
      setRest({ icon, changed: true })
    }

    if (!from || !to || reduceMotion) {
      settle()
      return undefined
    }

    const playback = animate(0, 1, {
      duration: node.current ? readSeconds(node.current, '--frontier-duration-enter', 0.36) : 0,
      ease: [0.32, 0.72, 0, 1],
      onUpdate: (progress) => {
        current.current = mix(from, to, progress)
        setFrame(current.current)
      },
      onComplete: settle,
    })

    return () => {
      playback.stop()
    }
  }, [icon, rest.icon, reduceMotion])

  if (frame || rest.icon.morph) {
    return (
      <AnimatedIcon
        {...props}
        ref={mergeRefs(node, ref)}
        animate={playing}
        animation={frame ? still : (rest.icon.animation ?? still)}
        loop={rest.icon.loop}
        iconNode={frame ? toNodes(frame) : rest.icon.iconNode}
      />
    )
  }

  const Rest = rest.icon

  return (
    <Rest
      key={Rest.displayName}
      {...props}
      ref={mergeRefs(node, ref)}
      animate={playing ?? rest.changed}
      data-enter={rest.changed ? '' : undefined}
    />
  )
})
