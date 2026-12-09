import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flip-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 8l7-5 7 5z' }],
  ['path', { d: 'M5 16h14l-7 5z' }],
  ['path', { d: 'M3 12h2M8 12h2M14 12h2M19 12h2' }],
]

/**
 * Flips upside down.
 */
export const FlipVertical = createAnimatedIcon({ name: 'FlipVertical', iconNode, ...ownMotion })
