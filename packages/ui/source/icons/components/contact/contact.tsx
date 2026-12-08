import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/contact/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 3, width: 16, height: 18, rx: 2 }],
  ['circle', { cx: 12, cy: 10, r: 3 }],
  ['path', { d: 'M8 17a4 4 0 0 1 8 0' }],
]

/**
 * A contact card.
 */
export const Contact = createAnimatedIcon({ name: 'Contact', iconNode, ...ownMotion })
