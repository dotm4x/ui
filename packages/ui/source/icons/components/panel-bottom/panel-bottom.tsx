import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panel-bottom/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 15h18' }],
]

/**
 * A panel at the bottom.
 */
export const PanelBottom = createAnimatedIcon({ name: 'PanelBottom', iconNode, ...ownMotion })
