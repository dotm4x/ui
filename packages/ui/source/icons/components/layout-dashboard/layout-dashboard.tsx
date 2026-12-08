import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-dashboard/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 7, height: 9, rx: 1 }],
  ['rect', { x: 14, y: 3, width: 7, height: 5, rx: 1 }],
  ['rect', { x: 14, y: 12, width: 7, height: 9, rx: 1 }],
  ['rect', { x: 3, y: 16, width: 7, height: 5, rx: 1 }],
]

/**
 * A dashboard.
 */
export const LayoutDashboard = createAnimatedIcon({
  name: 'LayoutDashboard',
  iconNode,
  ...ownMotion,
})
