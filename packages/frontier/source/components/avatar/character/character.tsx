import {
  motion,
  type TargetAndTransition,
  type Transition,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import { type ReactElement, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'

import type { Accessory } from './accessories.js'
import { Body } from './body.js'
import { type CharacterCast, defineCast } from './cast.js'
import { mix, readable } from './color.js'
import { type Expression, type EyePose, Idle, type Track } from './expressions.js'
import { bend } from './eyes.js'
import { layoutCharacter } from './layout.js'
import { Mark, ShapedEye, Tears } from './marks.js'
import { type LookAt, useGaze } from './use-gaze.js'
import { useTween } from './use-tween.js'

/** What a character does when the person does something to it: an expression for each. */
export interface Reactions {
  /** Worn while the pointer is over it. */
  hover?: Expression | undefined
  /** Worn for a moment after a press, also one made with the keyboard on what holds it. */
  press?: Expression | undefined
}

export interface CharacterProps {
  /** The text the character is drawn from. */
  seed: string
  /**
   * How it looks and moves, such as `Happy` or one of your own.
   * @default `Idle`
   */
  expression?: Expression | undefined
  /**
   * What it wears. The seed never adds any.
   * @default none
   */
  accessories?: readonly Accessory[] | undefined
  /**
   * Moves always, only under the pointer, or never.
   * @default `false`
   */
  animated?: boolean | 'hover' | undefined
  /**
   * Your own shapes and colors, from `defineCast`.
   * @default Frontier's
   */
  cast?: CharacterCast | undefined
  /** What the eyes follow. */
  lookAt?: LookAt | undefined
  /** How it answers the pointer and presses. */
  on?: Reactions | undefined
}

const frontierCast = defineCast()
const noAccessories: readonly Accessory[] = []
/** How long the answer to a press stays, in milliseconds. */
const pressTime = 900
const rest = { x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1 }
const morph: Transition = { duration: 0.3, ease: [0.45, 0.05, 0.5, 1] }

/** The movement of one part: each property keeps its own timing, and goes home without one. */
function movement(
  tracks: readonly Track[],
  once: readonly Track[] = [],
): {
  animate: TargetAndTransition
  transition: Transition
} {
  const animate: { [key: string]: number | number[] } = { ...rest }
  const transition: { [key: string]: unknown } = { ...morph }

  for (const { keyframes, duration } of once) {
    for (const [property, values] of Object.entries(keyframes)) {
      animate[property] = values
      transition[property] = { duration }
    }
  }

  for (const { keyframes, duration, pause = 0 } of tracks) {
    for (const [property, values] of Object.entries(keyframes)) {
      animate[property] = values
      transition[property] = { duration, repeat: Infinity, repeatDelay: pause }
    }
  }

  return { animate, transition: transition as Transition }
}

/** Where one eye goes for a pose; the left one mirrors the tilt and the spread. */
function eyeTarget(both: EyePose, own: EyePose, side: -1 | 1) {
  return {
    scaleX: (both.width ?? 1) + (own.width ?? 0),
    scaleY: (both.height ?? 1) + (own.height ?? 0),
    rotate: (both.tilt ?? 0) * side + (own.tilt ?? 0),
    x: (both.x ?? 0) * side,
    y: (both.y ?? 0) + (own.y ?? 0),
  }
}

/** A character drawn from a seed. No theme changes it. */
/**
 * How much of the movement of the eyes each place takes. The head turns as one: the face goes all
 * the way, and what holds further from it goes less.
 */
const shares = { face: 1, head: 0.6, ears: 0.35 } as const

/** Moves an accessory along with the eyes, so that it turns with the head. */
function Following({
  children,
  gaze,
  glance,
  share,
}: {
  children: ReactNode
  gaze: ReturnType<typeof useGaze>
  glance: Track | undefined
  share: number
}): ReactElement {
  const x = useTransform(gaze.x, (value) => value * share)
  const y = useTransform(gaze.y, (value) => value * share)
  const aside = glance?.keyframes.x?.map((value) => value * share)

  return (
    <motion.g style={{ x, y, scaleX: gaze.squeeze }}>
      <motion.g {...movement(glance && aside ? [{ ...glance, keyframes: { x: aside } }] : [])}>
        {children}
      </motion.g>
    </motion.g>
  )
}

export function Character({
  seed,
  expression = Idle,
  accessories = noAccessories,
  animated = false,
  cast = frontierCast,
  lookAt,
  on,
}: CharacterProps): ReactElement {
  const reduced = useReducedMotion() === true
  const [hovered, setHovered] = useState(false)
  const layout = useMemo(() => layoutCharacter(seed, cast), [seed, cast])
  const node = useRef<SVGSVGElement>(null)
  const [pressed, setPressed] = useState(0)
  const gaze = useGaze(node, lookAt, reduced)
  const anchors = useTween(layout.anchors, reduced)
  const reacts = on !== undefined
  const reaction = (pressed > 0 ? on?.press : undefined) ?? (hovered ? on?.hover : undefined)
  const pose = (reaction ?? expression)()

  // Heard on the button or link around it, so the keyboard reaches the same answer.
  useEffect(() => {
    const svg = node.current
    const target = svg?.closest('button, a[href]') ?? svg

    if (!target) {
      return undefined
    }

    const enter = (): void => {
      setHovered(true)
    }

    const leave = (): void => {
      setHovered(false)
    }

    const press = (): void => {
      setPressed((times) => times + 1)
    }

    target.addEventListener('pointerenter', enter)
    target.addEventListener('pointerleave', leave)
    target.addEventListener('click', press)

    return () => {
      target.removeEventListener('pointerenter', enter)
      target.removeEventListener('pointerleave', leave)
      target.removeEventListener('click', press)
    }
  }, [])

  useEffect(() => {
    if (pressed === 0 || !reacts) {
      return undefined
    }

    const done = setTimeout(() => {
      setPressed(0)
    }, pressTime)

    return () => {
      clearTimeout(done)
    }
  }, [reacts, pressed])
  const running = !reduced && (animated === true || (animated === 'hover' && hovered))
  const transition = reduced ? { duration: 0 } : morph
  const tint = pose.tint
  const body = tint ? mix(layout.colors.body, tint.color, tint.amount) : layout.colors.body
  const eyes = readable(body, layout.colors.eyes)
  const tracks = (part: Track['part']): Track[] =>
    running ? (pose.motion ?? []).filter((track) => track.part === part) : []
  // Life at rest, under whatever the expression moves: breathing, floating, blinking and a glance
  // aside now and then. The timings are those of blobatar (MIT).
  const breathe: Track = {
    part: 'body',
    keyframes: { scaleX: [1, 1.022, 1], scaleY: [1, 0.982, 1] },
    duration: 5.6,
  }
  const float: Track = { part: 'body', keyframes: { y: [0, -1.1, 0] }, duration: 6.8 }
  // Each blinks in its own time, so a row of them does not blink as one.
  const own = (seed.length % 7) * 0.2
  const blink: Track = {
    part: 'eyes',
    keyframes: { scaleY: [1, 0.1, 1] },
    duration: 0.18,
    pause: 4 + own,
  }
  const glance: Track = {
    part: 'eyes',
    keyframes: { x: [0, 0, 0, -1.8, -1.8, -1.8, 1.6, 1.6, 0, 0] },
    duration: 5.6 + own,
  }
  // Eyes that watch something do not wander.
  const idleEyes = lookAt === undefined ? [blink, glance] : [blink]
  const lifted = hovered && animated !== false && !reduced
  // The last of each place wins.
  const slots = new Map(accessories.map((accessory) => [accessory.slot ?? accessory, accessory]))

  return (
    <svg
      ref={node}
      aria-hidden={pose.label ? undefined : true}
      aria-label={pose.label}
      className="frontier-avatar__character"
      role={pose.label ? 'img' : undefined}
      viewBox="11 11 78 78"
    >
      {/* Comes up to meet the pointer. */}
      <motion.g
        animate={{ y: lifted ? -1.5 : 0, scale: lifted ? 1.04 : 1 }}
        initial={false}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
      >
        <motion.g
          {...movement(
            running ? [breathe, float, ...tracks('body')] : [],
            reduced ? [] : (pose.enter ?? []).filter((track) => track.part === 'body'),
          )}
        >
          <motion.g animate={{ y: pose.body?.y ?? 0 }} initial={false} transition={transition}>
            <motion.g animate={{ fill: body }} initial={false} transition={transition} fill={body}>
              <Body paths={layout.paths} still={reduced} />
            </motion.g>
            <motion.g style={{ x: gaze.x, y: gaze.y, scaleX: gaze.squeeze }}>
              <motion.g {...movement(running ? [...idleEyes, ...tracks('eyes')] : [])}>
                {layout.eyes.map((eye, index) => {
                  const { scaleX, scaleY, rotate, x, y } = eyeTarget(
                    pose.eyes ?? {},
                    index === 1 ? (pose.right ?? {}) : {},
                    index === 0 ? -1 : 1,
                  )

                  const curve =
                    (pose.eyes?.curve ?? 0) + (index === 1 ? (pose.right?.curve ?? 0) : 0)
                  // The squash that follows flattens the arch too, so it is drawn that much deeper.
                  const path = bend(eye.path, curve / Math.max(scaleY, 0.1))

                  return (
                    // Squashed inside, turned outside. A pose takes the place of the seed's own lean.
                    <motion.g
                      key={index}
                      animate={{ rotate: rotate + (pose.eyes ? 0 : eye.lean), x, y }}
                      initial={false}
                      transition={transition}
                    >
                      <motion.g
                        {...movement(running ? tracks(index === 0 ? 'leftEye' : 'rightEye') : [])}
                      >
                        <motion.g
                          animate={{ scaleX, scaleY }}
                          initial={false}
                          transition={transition}
                        >
                          {pose.eyeShape ? (
                            <ShapedEye eye={eye.path} shape={pose.eyeShape} />
                          ) : (
                            <motion.path
                              animate={{ d: path }}
                              d={path}
                              fill={eyes}
                              initial={false}
                              transition={transition}
                            />
                          )}
                        </motion.g>
                      </motion.g>
                    </motion.g>
                  )
                })}
              </motion.g>
            </motion.g>
            {pose.mark && (
              <Mark
                mark={pose.mark}
                running={running}
                x={anchors.sides.right - 9}
                y={anchors.top.y + 6}
              />
            )}
            {pose.tears && (
              <>
                {pose.tears === 'both' && (
                  <Tears eye={layout.eyes[0].path} running={running} side={-1} stream />
                )}
                <Tears
                  eye={layout.eyes[1].path}
                  running={running}
                  side={1}
                  stream={pose.tears === 'both'}
                />
              </>
            )}
            <motion.g {...movement(tracks('accessories'))}>
              {[...slots.values()].map((Worn) => (
                <Following
                  key={Worn.name}
                  gaze={gaze}
                  glance={running && lookAt === undefined ? glance : undefined}
                  share={shares[Worn.slot ?? 'head']}
                >
                  <Worn anchors={anchors} />
                </Following>
              ))}
            </motion.g>
          </motion.g>
        </motion.g>
      </motion.g>
    </svg>
  )
}
