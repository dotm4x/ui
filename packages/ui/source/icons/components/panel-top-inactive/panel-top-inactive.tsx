import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-top-inactive/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 9h2M8 9h2M14 9h2M19 9h2' }],
]

/**
 * A top panel that is off.
 */
export const PanelTopInactive = createAnimatedIcon({
  name: 'PanelTopInactive',
  iconNode,
  ...ownMotion,
})
