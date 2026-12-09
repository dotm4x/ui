import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevron-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'm15 6-6 6 6 6' }]]

/**
 * Points to the left or to the previous item.
 */
export const ChevronLeft = createAnimatedIcon({ name: 'ChevronLeft', iconNode, ...ownMotion })
