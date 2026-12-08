import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }]]

/**
 * A square.
 */
export const Square = createAnimatedIcon({ name: 'Square', iconNode, ...ownMotion })
