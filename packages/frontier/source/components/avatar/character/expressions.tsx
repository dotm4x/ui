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
  /** How far the eye arches, in the same units: up like a smile, or down when negative. */
  curve?: number
}

/** A movement that runs while an expression is on. */
export interface Track {
  /** What moves. `leftEye` and `rightEye` move one eye on its own. */
  part: 'body' | 'eyes' | 'leftEye' | 'rightEye' | 'accessories'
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
  /** Something drawn by the head: a vein of anger, sleep or a question. */
  mark?: 'vein' | 'sleep' | 'question'
  /** Tears: one from the right eye, or a stream from both. */
  tears?: 'one' | 'both'
  /** Draws the eyes as something other than eyes. */
  eyeShape?: 'star' | 'heart' | 'cross'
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
  return {
    // Two arches, as eyes squeezed by a smile, and a little hop of joy.
    label: 'Happy',
    eyes: { width: 2.3, height: 0.36, curve: 5.5, y: -0.5, x: 1.8 },
    body: { y: -1.8 },
    motion: [bounce(2.2, 1.4)],
    enter: [{ part: 'body', keyframes: { scaleY: [0.9, 1.06, 1] }, duration: 0.4 }],
  }
}

/** @experimental */
export function Sad(): Pose {
  return {
    // Eyes low and drooping outwards, over a body that sinks and lets a tear go.
    label: 'Sad',
    eyes: { width: 1.05, height: 0.62, tilt: -24, curve: -1.6, y: 4, x: 0.6 },
    body: { y: 2.8 },
    tint: { color: '#6f86b8', amount: 0.22 },
    tears: 'one',
    motion: [{ part: 'body', keyframes: { y: [0, 1.4, 0], scaleY: [1, 0.975, 1] }, duration: 3.6 }],
  }
}

/** @experimental */
export function Mad(): Pose {
  return {
    ...pose('Mad', [1.85, 0.26, -33, 0.4, 0.6], [0, -0.03, 5, 0], 0.8),
    tint: { color: '#d61f1f', amount: 0.68 },
    mark: 'vein',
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
  return {
    // One eye wide and high, the other narrowed, looking from side to side with the head tipping.
    label: 'Unsure',
    eyes: { width: 1, height: 1.08, y: -0.8, x: 0.4 },
    right: { width: 0.55, height: -0.74, tilt: -14, y: 2.2 },
    motion: [
      { part: 'eyes', keyframes: { x: [0, -2.6, -2.6, 2.6, 2.6, 0] }, duration: 3.4 },
      { part: 'body', keyframes: { rotate: [0, -4, -4, 3.5, 3.5, 0] }, duration: 3.4 },
    ],
  }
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
    label: 'In love',
    eyes: { y: -0.5, x: 2.4 },
    body: { y: -1.6 },
    eyeShape: 'heart',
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
  const turn = { duration: 0.8 }

  return {
    // Looking up and to one side, then down and to the other, with the eyes taking turns.
    label: 'Thinking',
    eyes: { width: 1.05, height: 0.82, y: 1.6, x: 0.4 },
    right: { y: -3.4 },
    body: { y: -0.4 },
    motion: [
      { part: 'leftEye', keyframes: { y: [0, -3.4, 0] }, ...turn },
      { part: 'rightEye', keyframes: { y: [0, 3.4, 0] }, ...turn },
      { part: 'eyes', keyframes: { x: [-1.6, 1.6, -1.6] }, duration: 1.6 },
    ],
  }
}

/** @experimental */
export function Laughing(): Pose {
  return {
    label: 'Laughing',
    eyes: { width: 2.3, height: 0.4, curve: 6, y: -1, x: 1.8 },
    body: { y: -1.8 },
    motion: [
      { part: 'body', keyframes: { y: [0, -3, 0], scaleY: [0.95, 1.05, 0.95] }, duration: 0.32 },
      { part: 'body', keyframes: { rotate: [-3, 3, -3] }, duration: 0.64 },
    ],
  }
}

/** @experimental */
export function Crying(): Pose {
  return {
    label: 'Crying',
    eyes: { width: 2, height: 0.3, tilt: -14, curve: 3.5, y: 1.5, x: 1.6 },
    body: { y: 1.6 },
    tint: { color: '#6f86b8', amount: 0.2 },
    tears: 'both',
    motion: [shake(0.35)],
  }
}

/** @experimental */
export function Sleeping(): Pose {
  return {
    label: 'Sleeping',
    eyes: { width: 2, height: 0.2, curve: -3, y: 2.6, x: 1.2 },
    body: { y: 2 },
    mark: 'sleep',
    motion: [
      { part: 'body', keyframes: { scaleX: [1, 1.05, 1], scaleY: [1, 0.93, 1] }, duration: 3.8 },
    ],
  }
}

/** @experimental */
export function Starstruck(): Pose {
  return {
    label: 'Starstruck',
    eyes: { y: -0.6, x: 2.6 },
    body: { y: -1.6 },
    eyeShape: 'star',
    motion: [bounce(2.4, 0.5)],
  }
}

/** @experimental */
export function Bored(): Pose {
  return {
    label: 'Bored',
    eyes: { width: 1.5, height: 0.42, y: 1.2, x: 0.8 },
    body: { y: 1.4 },
    // The eyes roll up and over, taking their time.
    motion: [
      {
        part: 'eyes',
        keyframes: { x: [0, -2, 0, 2, 0, 0], y: [0, -2.5, -4.5, -2.5, 0, 0] },
        duration: 4.6,
      },
    ],
  }
}

/** @experimental */
export function Dizzy(): Pose {
  return {
    label: 'Dizzy',
    eyes: { x: 1.2 },
    eyeShape: 'cross',
    motion: [
      { part: 'body', keyframes: { rotate: [-8, 8, -8], x: [-1.5, 1.5, -1.5] }, duration: 1.4 },
    ],
  }
}

/** @experimental */
export function Confused(): Pose {
  return {
    label: 'Confused',
    eyes: { y: -0.4, x: 0.6 },
    right: { height: -0.3, y: -2.6 },
    mark: 'question',
    motion: [{ part: 'body', keyframes: { rotate: [-7, -4, -7] }, duration: 2.4 }],
  }
}
