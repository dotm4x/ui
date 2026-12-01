import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/minus/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [['path', { d: 'M5 12h14' }]]

/**
 * Removes or decreases something.
 */
export const Minus = createAnimatedIcon({ name: 'Minus', iconNode, ...ownMotion })
