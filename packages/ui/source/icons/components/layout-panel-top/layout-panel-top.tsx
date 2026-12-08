import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-panel-top/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 7, rx: 1 }],
  ['rect', { x: 3, y: 14, width: 8, height: 7, rx: 1 }],
  ['rect', { x: 15, y: 14, width: 6, height: 7, rx: 1 }],
]

/**
 * A top panel layout.
 */
export const LayoutPanelTop = createAnimatedIcon({ name: 'LayoutPanelTop', iconNode, ...ownMotion })
