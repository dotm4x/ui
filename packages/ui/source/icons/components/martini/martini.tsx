import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/martini/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16l-8 9z' }],
  ['path', { d: 'M12 13v8' }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M15 4l3-2' }],
]

/**
 * A cocktail.
 */
export const Martini = createAnimatedIcon({ name: 'Martini', iconNode, ...ownMotion })
