import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevron-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'm6 9 6 6 6-6' }]]

/**
 * Points down or opens a list.
 */
export const ChevronDown = createAnimatedIcon({ name: 'ChevronDown', iconNode, ...ownMotion })
