import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-big-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 20l7-8h-4V4H9v8H5z' }]]

/**
 * A big arrow going down.
 */
export const ArrowBigDown = createAnimatedIcon({ name: 'ArrowBigDown', iconNode, ...ownMotion })
