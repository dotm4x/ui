import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/droplet/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z' }]]

/**
 * A drop.
 */
export const Droplet = createAnimatedIcon({ name: 'Droplet', iconNode, ...ownMotion })
