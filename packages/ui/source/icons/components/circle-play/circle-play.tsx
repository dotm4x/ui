import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-play/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M10 8l6 4-6 4z' }],
]

/**
 * Plays.
 */
export const CirclePlay = createAnimatedIcon({ name: 'CirclePlay', iconNode, ...ownMotion })
