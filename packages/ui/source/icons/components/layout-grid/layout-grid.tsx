import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-grid/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 4, width: 7, height: 7, rx: 1.5 }],
  ['rect', { x: 13, y: 4, width: 7, height: 7, rx: 1.5 }],
  ['rect', { x: 4, y: 13, width: 7, height: 7, rx: 1.5 }],
  ['rect', { x: 13, y: 13, width: 7, height: 7, rx: 1.5 }],
]

/**
 * Represents a grid of items.
 */
export const LayoutGrid = createAnimatedIcon({ name: 'LayoutGrid', iconNode, ...ownMotion })
