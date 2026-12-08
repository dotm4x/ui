import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pointer/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'm5 3 14 8-6.5 1.8L10 19z' }]]

/**
 * Represents a pointer that triggers an action.
 */
export const Pointer = createAnimatedIcon({ name: 'Pointer', iconNode, ...ownMotion })
