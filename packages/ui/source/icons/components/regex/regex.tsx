import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/regex/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M16 3v10M12 5.5l8 5M20 5.5l-8 5' }],
  ['rect', { x: 4, y: 15, width: 5, height: 5, rx: 1 }],
]

/**
 * A pattern.
 */
export const Regex = createAnimatedIcon({ name: 'Regex', iconNode, ...ownMotion })
