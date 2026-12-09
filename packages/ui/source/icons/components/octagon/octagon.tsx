import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/octagon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M8 3h8l5 5v8l-5 5H8l-5-5V8z' }]]

/**
 * An octagon.
 */
export const Octagon = createAnimatedIcon({ name: 'Octagon', iconNode, ...ownMotion })
