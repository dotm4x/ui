import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/utensils/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3v5a3 3 0 0 0 6 0V3' }],
  ['path', { d: 'M8 3v18' }],
  ['path', { d: 'M19 21V3c-3 1-4 5-4 10h4' }],
]

/**
 * Cutlery.
 */
export const Utensils = createAnimatedIcon({ name: 'Utensils', iconNode, ...ownMotion })
