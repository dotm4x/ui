import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-asterisk/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 8v8M8.5 10l7 4M15.5 10l-7 4' }],
]

/**
 * A required box.
 */
export const SquareAsterisk = createAnimatedIcon({ name: 'SquareAsterisk', iconNode, ...ownMotion })
