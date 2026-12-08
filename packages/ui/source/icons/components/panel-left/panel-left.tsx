import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 4, width: 18, height: 16, rx: 2 }],
  ['path', { d: 'M9 4v16' }],
]

/**
 * Toggles a side panel.
 */
export const PanelLeft = createAnimatedIcon({ name: 'PanelLeft', iconNode, ...ownMotion })
