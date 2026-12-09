import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-panel-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 7, height: 18, rx: 1 }],
  ['rect', { x: 14, y: 3, width: 7, height: 8, rx: 1 }],
  ['rect', { x: 14, y: 15, width: 7, height: 6, rx: 1 }],
]

/**
 * A side panel layout.
 */
export const LayoutPanelLeft = createAnimatedIcon({
  name: 'LayoutPanelLeft',
  iconNode,
  ...ownMotion,
})
