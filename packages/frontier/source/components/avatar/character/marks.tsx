import { motion, type Transition } from 'motion/react'
import type { ReactElement } from 'react'

import type { Pose } from './expressions.js'
import { spanOf } from './eyes.js'

const forever = (duration: number, running: boolean, more: Transition = {}): Transition =>
  running ? { duration, repeat: Infinity, ...more } : { duration: 0 }

/** What a pose draws by the head. Still, it is there without moving. */
export function Mark({
  mark,
  x,
  y,
  running,
}: {
  mark: NonNullable<Pose['mark']>
  x: number
  y: number
  running: boolean
}): ReactElement {
  return (
    <g
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform={`translate(${String(x)} ${String(y)})`}
    >
      {/* The cross of a vein that throbs, as comics draw anger. */}
      {mark === 'vein' && (
        <motion.path
          animate={running ? { scale: [1, 1.28, 1] } : { scale: 1 }}
          d="M-7-2Q-2-2-2-7M2-7Q2-2 7-2M7 2Q2 2 2 7M-2 7Q-2 2-7 2"
          initial={false}
          stroke="#8c0d12"
          strokeWidth={2.6}
          transition={forever(0.55, running)}
        />
      )}
      {mark === 'sleep' &&
        [0, 1].map((index) => (
          // Its place is on the group, so that rising does not undo it.
          <g key={index} transform={`translate(${String(index * 7)} ${String(index * -8)})`}>
            <motion.path
              animate={running ? { y: [3, -6], opacity: [0, 1, 0] } : { y: 0, opacity: 1 }}
              d={index === 0 ? 'M-3-3H3L-3 3H3' : 'M-4-4H4L-4 4H4'}
              initial={false}
              stroke="#8aa4ff"
              strokeWidth={2.2}
              transition={forever(2.4, running, { delay: index * 1.1 })}
            />
          </g>
        ))}
      {mark === 'question' && (
        <motion.path
          animate={running ? { rotate: [-12, 12, -12], y: [0, -2, 0] } : { rotate: 0, y: 0 }}
          d="M-4-4C-4-10 5-10 5-4.5C5-.5 0-1 0 3M0 8.5V8.6"
          initial={false}
          stroke="#f2b01e"
          strokeWidth={3}
          transition={forever(1.8, running)}
        />
      )}
    </g>
  )
}

/** A drop that forms under an eye and runs down, or several for crying hard. */
export function Tears({
  eye,
  side,
  stream,
  running,
}: {
  eye: string
  side: -1 | 1
  stream: boolean
  running: boolean
}): ReactElement {
  const { x, y, height } = spanOf(eye)

  return (
    <g transform={`translate(${String(x + side * 3)} ${String(y + height + 3)})`}>
      {(stream ? [0, 1, 2] : [0]).map((drop) => (
        <motion.path
          key={drop}
          animate={
            running
              ? { y: [0, stream ? 16 : 11], x: [0, stream ? side * 5 : 0], opacity: [0, 1, 0] }
              : { y: drop * 7, opacity: 1 }
          }
          d="M0 0C1.8 2.8 2.8 4.2 2.8 5.8A2.8 2.8 0 0 1-2.8 5.8C-2.8 4.2-1.8 2.8 0 0Z"
          fill="#7cc8f8"
          initial={false}
          transition={forever(
            stream ? 0.9 : 2.4,
            running,
            stream ? { delay: drop * 0.3 } : { repeatDelay: 0.8 },
          )}
        />
      ))}
    </g>
  )
}

/** An eye that is not an eye, in the place of one. */
export function ShapedEye({
  eye,
  shape,
}: {
  eye: string
  shape: NonNullable<Pose['eyeShape']>
}): ReactElement {
  const { x, y, height } = spanOf(eye)
  const size = height * 1.35
  const at = `translate(${String(x)} ${String(y)}) scale(${String(size / 6)})`

  if (shape === 'cross') {
    return (
      <path
        d="M-4.5-4.5L4.5 4.5M4.5-4.5L-4.5 4.5"
        fill="none"
        stroke="#1d1d22"
        strokeLinecap="round"
        strokeWidth={2.8}
        transform={at}
      />
    )
  }

  return shape === 'heart' ? (
    <path
      d="M0 6C-9 0-7.5-7-3.5-7C-1.5-7 0-5.5 0-4C0-5.5 1.5-7 3.5-7C7.5-7 9 0 0 6Z"
      fill="#b00f3c"
      transform={at}
    />
  ) : (
    <path
      d="M0-7.5L2.1-2.5L7.5-2.2L3.4 1.3L4.7 6.6L0 3.7L-4.7 6.6L-3.4 1.3L-7.5-2.2L-2.1-2.5Z"
      fill="#ffd23f"
      stroke="#7a4b00"
      strokeLinejoin="round"
      strokeWidth={1}
      transform={at}
    />
  )
}
