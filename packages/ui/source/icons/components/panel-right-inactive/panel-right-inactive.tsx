import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-right-inactive/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M15 3v2M15 8v2M15 14v2M15 19v2' }],
]

/**
 * A right panel that is off.
 */
export const PanelRightInactive = createAnimatedIcon({
  name: 'PanelRightInactive',
  iconNode,
  ...ownMotion,
})
