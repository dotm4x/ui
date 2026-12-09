import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/barcode/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5v14' }],
  ['path', { d: 'M7 5v14' }],
  ['path', { d: 'M11 5v14' }],
  ['path', { d: 'M14 5v14' }],
  ['path', { d: 'M18 5v14' }],
  ['path', { d: 'M21 5v14' }],
]

/**
 * A barcode.
 */
export const Barcode = createAnimatedIcon({ name: 'Barcode', iconNode, ...ownMotion })
