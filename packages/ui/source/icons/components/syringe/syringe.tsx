import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/syringe/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 5l5 5-9 9H5v-5z' }],
  ['path', { d: 'M16.5 7.5L21 3' }],
  ['path', { d: 'M10 9l2 2' }],
  ['path', { d: 'M5 19l-3 3' }],
]

/**
 * An injection.
 */
export const Syringe = createAnimatedIcon({ name: 'Syringe', iconNode, ...ownMotion })
