import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/triangle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 4l9 16H3z' }]]

/**
 * A triangle.
 */
export const Triangle = createAnimatedIcon({ name: 'Triangle', iconNode, ...ownMotion })
