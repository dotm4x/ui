// The poses are adapted from blobatar (MIT). See NOTICE.md.

/** How the eyes sit, measured from how the character rests. */
export interface TEyePose {
  /** Times the width at rest. */
  width?: number
  /** Times the height at rest. */
  height?: number
  /** Degrees; the two eyes mirror each other. */
  tilt?: number
  /** Down, in the units of the 100 by 100 canvas. */
  y?: number
  /** Apart, in the same units. */
  x?: number
}

/** A movement that runs while an expression is on. */
export interface TTrack {
  /** What moves. */
  part: 'body' | 'eyes' | 'accessories'
  /** The values each property goes through. */
  keyframes: { x?: number[]; y?: number[]; rotate?: number[]; scaleX?: number[]; scaleY?: number[] }
  /** Seconds. */
  duration: number
  /** Seconds between one run and the next. */
  pause?: number
}

/** A face to wear: where things go, and how they move meanwhile. Written as a function. */
export interface TPose {
  /** Said to people who do not see it. */
  label?: string
  /** Where both eyes go. */
  eyes?: TEyePose
  /** What the right eye does on top of both. */
  right?: TEyePose
  /** How far down the body goes. */
  body?: { y?: number }
  /** A color laid over the body, and how strongly, from 0 to 1. */
  tint?: { color: string; amount: number }
  motion?: readonly TTrack[]
  /** A movement that runs once, as the expression arrives. */
  enter?: readonly Omit<TTrack, 'pause'>[]
}

/** A function that returns a pose, so that your own are written like the ones included. */
export type TExpression = () => TPose

/** A tremor, such as of anger or fright. */
export const shake = (strength = 0.6): TTrack => ({
  part: 'body',
  keyframes: { x: [0, -strength, strength * 0.7, -strength * 0.4, 0] },
  duration: 0.12,
})

/** Hops now and then. */
export const bounce = (height = 4, pause = 0.6): TTrack => ({
  part: 'body',
  keyframes: { y: [0, -height, 0], scaleY: [0.94, 1.05, 1] },
  duration: 0.45,
  pause,
})

const pose = (
  label: string,
  [width, height, tilt, y, x]: readonly [number, number, number, number, number],
  [rightWidth, rightHeight, rightTilt, rightY]: readonly [number, number, number, number],
  body: number,
): TPose => ({
  label,
  eyes: { width, height, tilt, y, x },
  right: { width: rightWidth, height: rightHeight, tilt: rightTilt, y: rightY },
  body: { y: body },
})

export function Idle(): TPose {
  return {}
}

export function Happy(): TPose {
  return pose('Happy', [1.72, 0.3, 8, -1.5, 1.5], [0.08, 0.05, -16, 0], -2.2)
}

export function Sad(): TPose {
  return pose('Sad', [0.6, 0.56, 26, 3.6, 1.9], [-0.05, -0.07, -7, 0], 2.6)
}

export function Mad(): TPose {
  return {
    ...pose('Mad', [1.85, 0.26, -33, 0.4, 0.6], [0, -0.03, 5, 0], 0.8),
    tint: { color: '#e5481f', amount: 0.55 },
    motion: [shake(0.7)],
  }
}

export function Surprised(): TPose {
  return {
    ...pose('Surprised', [1.34, 1.2, -6, -1.05, 0.5], [0.05, 0.07, 3, 0], -1.4),
    // A squash and a stretch, which also answers a press well.
    enter: [
      {
        part: 'body',
        keyframes: { scaleX: [1.12, 0.95, 1], scaleY: [0.86, 1.08, 1] },
        duration: 0.42,
      },
    ],
  }
}

export function Wink(): TPose {
  return pose('Winking', [1.32, 0.76, 5, -0.6, 0.8], [0.26, -0.56, -11, 0], -1.1)
}

export function Sleepy(): TPose {
  return {
    ...pose('Sleepy', [1.14, 0.22, 0, 2.4, 0.3], [-0.04, 0.03, 4, 0], 1.2),
    motion: [{ part: 'body', keyframes: { scaleY: [1, 0.96, 1] }, duration: 3.2 }],
  }
}

export function Smug(): TPose {
  return pose('Smug', [1.3, 0.42, 18, -0.5, 0.5], [0.06, -0.06, -36, 0], -1)
}

export function Unsure(): TPose {
  return pose('Unsure', [0.95, 1.02, 4, -0.2, 0.3], [0.24, -0.44, -18, 0], 0)
}

export function Scared(): TPose {
  return {
    ...pose('Scared', [0.78, 0.96, -12, -1.5, -0.8], [-0.04, 0.05, 4, 0], -0.6),
    motion: [shake(0.45)],
  }
}

export function Love(): TPose {
  return {
    ...pose('In love', [0.86, 1.28, -14, -0.5, -0.35], [0.05, 0.06, 6, 0], -1.6),
    tint: { color: '#e8457a', amount: 0.5 },
    motion: [bounce(2, 1)],
  }
}

export function Shy(): TPose {
  return {
    ...pose('Shy', [0.62, 0.5, 10, 1.4, -0.2], [-0.05, -0.04, -8, 0], 0.9),
    tint: { color: '#f09a8c', amount: 0.4 },
  }
}

export function Sick(): TPose {
  return {
    ...pose('Sick', [1.25, 0.34, 20, 1.8, 0.8], [0.05, -0.05, -6, 0], 1.4),
    tint: { color: '#6fae3f', amount: 0.55 },
    motion: [shake(0.2)],
  }
}

export function Thinking(): TPose {
  return {
    ...pose('Thinking', [1.15, 0.62, 0, 4.2, 0.4], [0.02, 0.06, 0, -8.4], -0.4),
    motion: [{ part: 'eyes', keyframes: { rotate: [-5, 5, -5] }, duration: 1.8 }],
  }
}
