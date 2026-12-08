import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-bottom-open/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 15h18' }],
  ['path', { d: 'M9 7l3 3 3-3' }],
]

/**
 * Opens a bottom panel.
 */
export const PanelBottomOpen = createAnimatedIcon({
  name: 'PanelBottomOpen',
  iconNode,
  ...ownMotion,
})
