import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/octagon-pause/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3h8l5 5v8l-5 5H8l-5-5V8z' }],
  ['path', { d: 'M10 9v6' }],
  ['path', { d: 'M14 9v6' }],
]

/**
 * A paused state.
 */
export const OctagonPause = createAnimatedIcon({ name: 'OctagonPause', iconNode, ...ownMotion })
