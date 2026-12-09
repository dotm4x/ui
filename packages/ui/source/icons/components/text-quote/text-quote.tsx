import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/text-quote/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M10 12h11' }],
  ['path', { d: 'M10 18h11' }],
  ['path', { d: 'M4 11v8' }],
]

/**
 * A quotation.
 */
export const TextQuote = createAnimatedIcon({ name: 'TextQuote', iconNode, ...ownMotion })
