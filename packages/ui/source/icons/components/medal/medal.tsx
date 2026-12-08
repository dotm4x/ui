import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/medal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 15, r: 5 }],
  ['path', { d: 'M8 3l4 7 4-7' }],
]

/**
 * A medal.
 */
export const Medal = createAnimatedIcon({ name: 'Medal', iconNode, ...ownMotion })
