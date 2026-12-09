import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/filter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M3 4h18l-7 8.5V20l-4-2v-5.5z' }]]

/**
 * Filters.
 */
export const Filter = createAnimatedIcon({ name: 'Filter', iconNode, ...ownMotion })
