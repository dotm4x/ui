import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/annoyed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 10h2M14 10h2' }],
  ['path', { d: 'M8 16h6' }],
]

/**
 * Annoyed.
 */
export const Annoyed = createAnimatedIcon({ name: 'Annoyed', iconNode, ...ownMotion })
