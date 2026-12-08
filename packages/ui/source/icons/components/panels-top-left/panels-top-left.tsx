import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panels-top-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 9h18' }],
  ['path', { d: 'M9 9v12' }],
]

/**
 * A top and side layout.
 */
export const PanelsTopLeft = createAnimatedIcon({ name: 'PanelsTopLeft', iconNode, ...ownMotion })
