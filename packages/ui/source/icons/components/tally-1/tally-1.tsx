import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tally-1/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 4v16' }]]

/**
 * A count of 1.
 */
export const Tally1 = createAnimatedIcon({ name: 'Tally1', iconNode, ...ownMotion })
