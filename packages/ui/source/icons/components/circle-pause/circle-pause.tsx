import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-pause/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M10 9v6' }],
  ['path', { d: 'M14 9v6' }],
]

/**
 * Pauses.
 */
export const CirclePause = createAnimatedIcon({ name: 'CirclePause', iconNode, ...ownMotion })
