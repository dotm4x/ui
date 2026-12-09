import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-big-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 4l7 8h-4v8H9v-8H5z' }]]

/**
 * A big arrow going up.
 */
export const ArrowBigUp = createAnimatedIcon({ name: 'ArrowBigUp', iconNode, ...ownMotion })
