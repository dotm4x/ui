import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/slash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M7 21L17 3' }]]

/**
 * A slash.
 */
export const Slash = createAnimatedIcon({ name: 'Slash', iconNode, ...ownMotion })
