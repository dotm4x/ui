import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/diamond/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 3l9 9-9 9-9-9z' }]]

/**
 * A diamond.
 */
export const Diamond = createAnimatedIcon({ name: 'Diamond', iconNode, ...ownMotion })
