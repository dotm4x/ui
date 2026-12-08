import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M5 12h14' }]]

/**
 * Removes or decreases something.
 */
export const Minus = createAnimatedIcon({ name: 'Minus', iconNode, ...ownMotion })
