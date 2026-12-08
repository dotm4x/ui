import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/piano/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 14, rx: 1 }],
  ['path', { d: 'M7.5 5v14M16.5 5v14' }],
  ['path', { d: 'M12 12v7' }],
]

/**
 * A piano.
 */
export const Piano = createAnimatedIcon({ name: 'Piano', iconNode, ...ownMotion })
