import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/chevron-left/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [['path', { d: 'm15 6-6 6 6 6' }]]

/**
 * Points to the left or to the previous item.
 */
export const ChevronLeft = createAnimatedIcon({ name: 'ChevronLeft', iconNode, ...ownMotion })
