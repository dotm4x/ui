import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-big-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M4 12l8-7v4h8v6h-8v4z' }]]

/**
 * A big arrow going left.
 */
export const ArrowBigLeft = createAnimatedIcon({ name: 'ArrowBigLeft', iconNode, ...ownMotion })
