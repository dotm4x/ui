import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevron-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M6 15l6 -6 6 6' }]]

/**
 * Points up.
 */
export const ChevronUp = createAnimatedIcon({ name: 'ChevronUp', iconNode, ...ownMotion })
