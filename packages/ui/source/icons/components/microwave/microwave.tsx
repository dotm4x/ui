import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/microwave/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
  ['rect', { x: 5, y: 8, width: 10, height: 8, rx: 1 }],
  ['path', { d: 'M18.5 9h.01M18.5 12h.01' }],
  ['path', { d: 'M8 12c1-1.5 2 1.5 3 0s1 0 1 0' }],
]

/**
 * A microwave.
 */
export const Microwave = createAnimatedIcon({ name: 'Microwave', iconNode, ...ownMotion })
