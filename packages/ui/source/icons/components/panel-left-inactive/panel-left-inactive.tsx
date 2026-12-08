import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-left-inactive/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9 3v2M9 8v2M9 14v2M9 19v2' }],
]

/**
 * A left panel that is off.
 */
export const PanelLeftInactive = createAnimatedIcon({
  name: 'PanelLeftInactive',
  iconNode,
  ...ownMotion,
})
