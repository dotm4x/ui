import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'm4 12 5 5L20 6' }]]

/**
 * Confirms a value or a completed step, as in a checked box.
 */
export const Check = createAnimatedIcon({ name: 'Check', iconNode, ...ownMotion })
