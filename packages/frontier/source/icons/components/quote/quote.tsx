import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/quote/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M5 11h5v4a4 4 0 0 1-4 4v-2a2 2 0 0 0 2-2H5V8a3 3 0 0 1 3-3' }],
  ['path', { d: 'M14 11h5v4a4 4 0 0 1-4 4v-2a2 2 0 0 0 2-2h-3V8a3 3 0 0 1 3-3' }],
]

/**
 * Quotes someone.
 */
export const Quote = createAnimatedIcon({ name: 'Quote', iconNode, ...ownMotion })
