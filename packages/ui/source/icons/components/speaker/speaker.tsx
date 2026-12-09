import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/speaker/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 3, width: 14, height: 18, rx: 2 }],
  ['circle', { cx: 12, cy: 14.5, r: 3.5 }],
  ['path', { d: 'M12 7h.01' }],
]

/**
 * A loudspeaker.
 */
export const Speaker = createAnimatedIcon({ name: 'Speaker', iconNode, ...ownMotion })
