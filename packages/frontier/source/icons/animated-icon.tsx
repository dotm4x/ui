'use client'

import { animate, useReducedMotion } from 'motion/react'
import { forwardRef, useCallback, useEffect, useRef } from 'react'

import { mergeRefs } from './helpers/merge-refs.js'
import { readSeconds } from './helpers/read-seconds.js'
import { Icon } from './icon.js'
import type { TAnimatedIconProps, TIconAnimation, TIconNode } from './types.js'

type TAnimatedIconRenderProps = TAnimatedIconProps & {
  animation: TIconAnimation
  iconNode: TIconNode
  loop?: boolean | undefined
}

/** Starts every track of an animation on the shapes of a drawn icon. */
function playTracks(svg: SVGSVGElement, animation: TIconAnimation, repeat: number) {
  const total = readSeconds(svg, '--frontier-duration-slow', 0.8)
  const shapes = Array.from(svg.children) as SVGElement[]

  return animation.flatMap(
    ({ parts, keyframes, origin = '12px 12px', delay = 0, duration = 1, ease = 'easeInOut' }) => {
      const moved = parts ? parts.flatMap((part) => shapes[part] ?? []) : shapes

      return moved.map((shape) => {
        shape.style.transformBox = 'view-box'
        shape.style.transformOrigin = origin

        return animate(shape, keyframes, {
          delay: delay * total,
          duration: duration * total,
          ease,
          repeat,
        })
      })
    },
  )
}

/** An icon that plays its own animation. A generic `motion` given to it replaces that animation. */
export const AnimatedIcon = forwardRef<SVGSVGElement, TAnimatedIconRenderProps>(
  function AnimatedIcon(
    { animate: playing, animation, controls, loop, motion, onAnimationStart, ...props },
    ref,
  ) {
    const node = useRef<SVGSVGElement>(null)
    const running = useRef<ReturnType<typeof playTracks>>([])
    const reduceMotion = useReducedMotion()
    const own = motion === undefined

    const stop = useCallback(() => {
      running.current.forEach((playback) => {
        // Completing leaves each shape on its last keyframe, which is the icon as drawn. A loop
        // has no end to complete to, so it is cancelled.
        if (loop) {
          playback.cancel()
        } else {
          playback.complete()
        }
      })
      running.current = []
    }, [loop])

    const start = useCallback(
      async (repeat: number) => {
        const svg = node.current

        if (!svg || !own || reduceMotion) {
          return
        }

        stop()
        running.current = playTracks(svg, animation, repeat)
        await Promise.all(running.current.map((playback) => playback.finished))
      },
      [animation, own, reduceMotion, stop],
    )

    const play = useCallback(() => start(0), [start])

    useEffect(() => controls?.connect({ play, stop }), [controls, play, stop])

    // An animation that is replaced, or whose icon leaves, ends.
    useEffect(() => stop, [animation, stop])

    useEffect(() => {
      if (!playing) {
        return undefined
      }

      start(loop ? Infinity : 0).catch(() => undefined)

      // A loop lasts as long as it is asked for.
      return loop ? stop : undefined
    }, [loop, playing, start, stop])

    return (
      <Icon
        {...props}
        ref={mergeRefs(node, ref)}
        animate={own ? undefined : playing}
        data-own={own ? '' : undefined}
        motion={motion}
        onAnimationStart={(event) => {
          onAnimationStart?.(event)

          if (event.animationName === 'frontier-icon-cue' && event.target === event.currentTarget) {
            play().catch(() => undefined)
          }
        }}
      />
    )
  },
)
