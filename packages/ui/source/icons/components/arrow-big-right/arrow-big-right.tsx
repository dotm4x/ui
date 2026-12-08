import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-big-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M20 12l-8-7v4H4v6h8v4z' }]]

/**
 * A big arrow going right.
 */
export const ArrowBigRight = createAnimatedIcon({ name: 'ArrowBigRight', iconNode, ...ownMotion })
