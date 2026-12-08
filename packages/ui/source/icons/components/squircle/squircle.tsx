import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/squircle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 3c7 0 9 2 9 9s-2 9-9 9-9-2-9-9 2-9 9-9z' }]]

/**
 * A squircle.
 */
export const Squircle = createAnimatedIcon({ name: 'Squircle', iconNode, ...ownMotion })
