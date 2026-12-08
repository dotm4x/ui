import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/candle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 2c1.5 1.5 2 2.5 0 4.5-2-2-1.5-3 0-4.5z' }],
  ['path', { d: 'M12 7v3' }],
  ['rect', { x: 8, y: 10, width: 8, height: 11, rx: 1 }],
]

/**
 * A candle.
 */
export const Candle = createAnimatedIcon({ name: 'Candle', iconNode, ...ownMotion })
