import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-right-close/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M15 3v18' }],
  ['path', { d: 'M7 9l3 3-3 3' }],
]

/**
 * Closes a right panel.
 */
export const PanelRightClose = createAnimatedIcon({
  name: 'PanelRightClose',
  iconNode,
  ...ownMotion,
})
