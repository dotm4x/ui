import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sigma/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M18 6V4H6l6 8-6 8h12v-2' }]]

/**
 * A sum.
 */
export const Sigma = createAnimatedIcon({ name: 'Sigma', iconNode, ...ownMotion })
