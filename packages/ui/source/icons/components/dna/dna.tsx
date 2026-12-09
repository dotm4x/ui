import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dna/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 3c0 6 10 12 10 18' }],
  ['path', { d: 'M17 3c0 6-10 12-10 18' }],
  ['path', { d: 'M8.5 6h7' }],
  ['path', { d: 'M8.5 18h7' }],
]

/**
 * DNA.
 */
export const Dna = createAnimatedIcon({ name: 'Dna', iconNode, ...ownMotion })
