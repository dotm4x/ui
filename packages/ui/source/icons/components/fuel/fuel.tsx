import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/fuel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16' }],
  ['path', { d: 'M3 21h12' }],
  ['path', { d: 'M4 10h10' }],
  ['path', { d: 'M14 13h2a2 2 0 0 1 2 2v1a1.5 1.5 0 0 0 3 0V8l-3-3' }],
]

/**
 * Fuel.
 */
export const Fuel = createAnimatedIcon({ name: 'Fuel', iconNode, ...ownMotion })
