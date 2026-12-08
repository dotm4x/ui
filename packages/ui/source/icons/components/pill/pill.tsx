import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pill/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4.5 12.5l8-8a4.95 4.95 0 0 1 7 7l-8 8a4.95 4.95 0 0 1-7-7z' }],
  ['path', { d: 'M8.5 8.5l7 7' }],
]

/**
 * A pill.
 */
export const Pill = createAnimatedIcon({ name: 'Pill', iconNode, ...ownMotion })
