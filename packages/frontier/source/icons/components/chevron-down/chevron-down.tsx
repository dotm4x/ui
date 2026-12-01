import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/chevron-down/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [['path', { d: 'm6 9 6 6 6-6' }]]

/**
 * Points down or opens a list.
 */
export const ChevronDown = createAnimatedIcon({ name: 'ChevronDown', iconNode, ...ownMotion })
