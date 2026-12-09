import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wand/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20L14 10' }],
  ['path', { d: 'M18 2v6M15 5h6' }],
  ['path', { d: 'M20 13v3M18.5 14.5h3' }],
  ['path', { d: 'M7 5h.01' }],
]

/**
 * Magic.
 */
export const Wand = createAnimatedIcon({ name: 'Wand', iconNode, ...ownMotion })
