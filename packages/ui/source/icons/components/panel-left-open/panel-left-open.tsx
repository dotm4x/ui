import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-left-open/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9 3v18' }],
  ['path', { d: 'M14 9l3 3-3 3' }],
]

/**
 * Opens a side panel.
 */
export const PanelLeftOpen = createAnimatedIcon({ name: 'PanelLeftOpen', iconNode, ...ownMotion })
