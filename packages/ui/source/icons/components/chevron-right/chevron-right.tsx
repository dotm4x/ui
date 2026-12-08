import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevron-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'm9 6 6 6-6 6' }]]

/**
 * Points to the right or to the next item.
 */
export const ChevronRight = createAnimatedIcon({ name: 'ChevronRight', iconNode, ...ownMotion })
