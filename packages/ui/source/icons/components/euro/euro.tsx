import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/euro/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 7c-1.5-2-3.5-3-6-3a7 7 0 0 0 0 16c2.5 0 4.5-1 6-3' }],
  ['path', { d: 'M4 10h10M4 14h10' }],
]

/**
 * Euros.
 */
export const Euro = createAnimatedIcon({ name: 'Euro', iconNode, ...ownMotion })
