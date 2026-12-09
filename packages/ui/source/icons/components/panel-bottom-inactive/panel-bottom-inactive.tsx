import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-bottom-inactive/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 15h2M8 15h2M14 15h2M19 15h2' }],
]

/**
 * A bottom panel that is off.
 */
export const PanelBottomInactive = createAnimatedIcon({
  name: 'PanelBottomInactive',
  iconNode,
  ...ownMotion,
})
