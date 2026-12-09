import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-top-close/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 9h18' }],
  ['path', { d: 'M9 13l3 3 3-3' }],
]

/**
 * Closes a top panel.
 */
export const PanelTopClose = createAnimatedIcon({ name: 'PanelTopClose', iconNode, ...ownMotion })
