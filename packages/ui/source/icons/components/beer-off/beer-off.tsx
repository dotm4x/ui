import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/beer-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 8h11v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M16 10h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2' }],
  ['path', { d: 'M5 8a2.5 2.5 0 0 1 2.5-3 3 3 0 0 1 5-.5A2.5 2.5 0 0 1 16 8' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Beer is off.
 */
export const BeerOff = createAnimatedIcon({ name: 'BeerOff', iconNode, ...ownMotion })
