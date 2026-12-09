import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-list/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 4, width: 6, height: 6, rx: 1 }],
  ['rect', { x: 3, y: 14, width: 6, height: 6, rx: 1 }],
  ['path', { d: 'M13 7h8' }],
  ['path', { d: 'M13 17h8' }],
]

/**
 * A list layout.
 */
export const LayoutList = createAnimatedIcon({ name: 'LayoutList', iconNode, ...ownMotion })
