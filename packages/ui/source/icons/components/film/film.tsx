import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/film/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8 3v18' }],
  ['path', { d: 'M16 3v18' }],
  ['path', { d: 'M3 8h5M3 16h5M16 8h5M16 16h5' }],
  ['path', { d: 'M8 12h8' }],
]

/**
 * Film.
 */
export const Film = createAnimatedIcon({ name: 'Film', iconNode, ...ownMotion })
