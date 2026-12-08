import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/languages/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h10' }],
  ['path', { d: 'M8 3v3' }],
  ['path', { d: 'M11 6c-1 5-4 8-8 10M6 9c1 3 3 5 6 6' }],
  ['path', { d: 'M12 21l4.5-10L21 21M13.8 17h5.4' }],
]

/**
 * Languages.
 */
export const Languages = createAnimatedIcon({ name: 'Languages', iconNode, ...ownMotion })
