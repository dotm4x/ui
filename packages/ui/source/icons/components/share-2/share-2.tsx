import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/share-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 18, cy: 5, r: 3 }],
  ['circle', { cx: 6, cy: 12, r: 3 }],
  ['circle', { cx: 18, cy: 19, r: 3 }],
  ['path', { d: 'M8.6 10.5l6.8-4' }],
  ['path', { d: 'M8.6 13.5l6.8 4' }],
]

/**
 * Shares through connections.
 */
export const Share2 = createAnimatedIcon({ name: 'Share2', iconNode, ...ownMotion })
