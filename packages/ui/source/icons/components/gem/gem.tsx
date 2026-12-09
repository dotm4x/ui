import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gem/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 4h12l4 6-10 11L2 10z' }],
  ['path', { d: 'M2 10h20' }],
  ['path', { d: 'M10 4l-2 6 4 11 4-11-2-6' }],
]

/**
 * A gem.
 */
export const Gem = createAnimatedIcon({ name: 'Gem', iconNode, ...ownMotion })
