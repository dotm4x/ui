import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-stop/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['rect', { x: 9, y: 9, width: 6, height: 6, rx: 1 }],
]

/**
 * Stops, in a circle.
 */
export const CircleStop = createAnimatedIcon({ name: 'CircleStop', iconNode, ...ownMotion })
