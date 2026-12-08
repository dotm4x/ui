import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/id-card/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
  ['circle', { cx: 8, cy: 11, r: 2 }],
  ['path', { d: 'M5 16a3 3 0 0 1 6 0' }],
  ['path', { d: 'M14 10h4M14 14h3' }],
]

/**
 * An ID card.
 */
export const IdCard = createAnimatedIcon({ name: 'IdCard', iconNode, ...ownMotion })
