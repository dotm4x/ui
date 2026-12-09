import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-right-open/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M15 3v18' }],
  ['path', { d: 'M10 9l-3 3 3 3' }],
]

/**
 * Opens a right panel.
 */
export const PanelRightOpen = createAnimatedIcon({ name: 'PanelRightOpen', iconNode, ...ownMotion })
