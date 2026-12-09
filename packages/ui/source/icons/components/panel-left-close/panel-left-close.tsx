import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-left-close/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9 3v18' }],
  ['path', { d: 'M17 9l-3 3 3 3' }],
]

/**
 * Closes a side panel.
 */
export const PanelLeftClose = createAnimatedIcon({ name: 'PanelLeftClose', iconNode, ...ownMotion })
