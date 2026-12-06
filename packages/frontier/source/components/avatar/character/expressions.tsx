// The poses are adapted from blobatar (MIT). See NOTICE.md.

/** How the eyes sit, measured from how the character rests. */
export interface EyePose {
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
export interface Track {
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
export interface Pose {
  /** Said to people who do not see it. */
  label?: string
  /** Where both eyes go. */
  eyes?: EyePose
  /** What the right eye does on top of both. */
  right?: EyePose
  /** How far down the body goes. */
  body?: { y?: number }
  /** A color laid over the body, and how strongly, from 0 to 1. */
  tint?: { color: string; amount: number }
  motion?: readonly Track[]
  /** A movement that runs once, as the expression arrives. */
  enter?: readonly Omit<Track, 'pause'>[]
}

/** A function that returns a pose, so that your own are written like the ones included. */
export type Expression = () => Pose

/**
 * A tremor, such as of anger or fright.
 *
 * @experimental
 */
export const shake = (strength = 0.6): Track => ({
  part: 'body',
  keyframes: { x: [0, -strength, strength * 0.7, -strength * 0.4, 0] },
  duration: 0.12,
})

/**
 * Hops now and then.
 *
 * @experimental
 */
export const bounce = (height = 4, pause = 0.6): Track => ({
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
): Pose => ({
  label,
  eyes: { width, height, tilt, y, x },
  right: { width: rightWidth, height: rightHeight, tilt: rightTilt, y: rightY },
  body: { y: body },
})

/** @experimental */
export function Idle(): Pose {
  return {}
}

/** @experimental */
export function Happy(): Pose {
  return pose('Happy', [1.72, 0.3, 8, -1.5, 1.5], [0.08, 0.05, -16, 0], -2.2)
}

/** @experimental */
export function Sad(): Pose {
  return {
    // The lean of the eyes of love, but smaller, lower, and without its color or its bounce.
    ...pose('Sad', [0.72, 0.84, -16, 3, 0.1], [0, 0, 0, 0], 2.4),
    motion: [{ part: 'body', keyframes: { y: [0, 1.2, 0] }, duration: 3.6 }],
  }
}

/** @experimental */
export function Mad(): Pose {
  return {
    ...pose('Mad', [1.85, 0.26, -33, 0.4, 0.6], [0, -0.03, 5, 0], 0.8),
    tint: { color: '#d61f1f', amount: 0.68 },
    motion: [shake(0.7)],
  }
}

/** @experimental */
export function Surprised(): Pose {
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

/** @experimental */
export function Wink(): Pose {
  return pose('Winking', [1.32, 0.76, 5, -0.6, 0.8], [0.26, -0.56, -11, 0], -1.1)
}

/** @experimental */
export function Sleepy(): Pose {
  return {
    ...pose('Sleepy', [1.14, 0.22, 0, 2.4, 0.3], [-0.04, 0.03, 4, 0], 1.2),
    motion: [{ part: 'body', keyframes: { scaleY: [1, 0.96, 1] }, duration: 3.2 }],
  }
}

/** @experimental */
export function Smug(): Pose {
  return pose('Smug', [1.3, 0.42, 18, -0.5, 0.5], [0.06, -0.06, -36, 0], -1)
}

/** @experimental */
export function Unsure(): Pose {
  return pose('Unsure', [0.95, 1.02, 4, -0.2, 0.3], [0.24, -0.44, -18, 0], 0)
}

/** @experimental */
export function Scared(): Pose {
  return {
    // Eyes stretched wide open, high and apart, on a face that has gone pale and trembles.
    ...pose('Scared', [1.2, 1.75, 0, -2.8, 1.8], [0, 0, 0, 0], -1.4),
    tint: { color: '#dbe6f5', amount: 0.45 },
    motion: [shake(0.45)],
  }
}

/** @experimental */
export function Love(): Pose {
  return {
    ...pose('In love', [0.86, 1.28, -14, -0.5, -0.35], [0.05, 0.06, 6, 0], -1.6),
    tint: { color: '#e8457a', amount: 0.5 },
    motion: [bounce(2, 1)],
  }
}

/** @experimental */
export function Shy(): Pose {
  return {
    ...pose('Shy', [0.62, 0.5, 10, 1.4, -0.2], [-0.05, -0.04, -8, 0], 0.9),
    tint: { color: '#f09a8c', amount: 0.4 },
  }
}

/** @experimental */
export function Sick(): Pose {
  return {
    ...pose('Sick', [1.25, 0.34, 20, 1.8, 0.8], [0.05, -0.05, -6, 0], 1.4),
    tint: { color: '#6fae3f', amount: 0.55 },
    motion: [shake(0.2)],
  }
}

/** @experimental */
export function Thinking(): Pose {
  return {
    ...pose('Thinking', [1.15, 0.62, 0, 4.2, 0.4], [0.02, 0.06, 0, -8.4], -0.4),
    motion: [{ part: 'eyes', keyframes: { rotate: [-5, 5, -5] }, duration: 1.8 }],
  }
}
