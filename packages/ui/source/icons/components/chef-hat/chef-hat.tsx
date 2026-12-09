import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chef-hat/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M7 15a4.5 4.5 0 0 1-1.5-8.7A4 4 0 0 1 12 4a4 4 0 0 1 6.5 2.3A4.5 4.5 0 0 1 17 15' },
  ],
  ['path', { d: 'M7 15v6h10v-6' }],
  ['path', { d: 'M7 18h10' }],
]

/**
 * A chef hat.
 */
export const ChefHat = createAnimatedIcon({ name: 'ChefHat', iconNode, ...ownMotion })
