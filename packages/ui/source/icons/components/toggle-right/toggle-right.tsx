import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/toggle-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 12, rx: 6 }],
  ['circle', { cx: 16, cy: 12, r: 3 }],
]

/**
 * A switch that is on.
 */
export const ToggleRight = createAnimatedIcon({ name: 'ToggleRight', iconNode, ...ownMotion })
