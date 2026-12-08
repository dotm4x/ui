import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-dashed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20.91 13.25A9 9 0 0 1 19.19 17.42' }],
  ['path', { d: 'M17.42 19.19A9 9 0 0 1 13.25 20.91' }],
  ['path', { d: 'M10.75 20.91A9 9 0 0 1 6.58 19.19' }],
  ['path', { d: 'M4.81 17.42A9 9 0 0 1 3.09 13.25' }],
  ['path', { d: 'M3.09 10.75A9 9 0 0 1 4.81 6.58' }],
  ['path', { d: 'M6.58 4.81A9 9 0 0 1 10.75 3.09' }],
  ['path', { d: 'M13.25 3.09A9 9 0 0 1 17.42 4.81' }],
  ['path', { d: 'M19.19 6.58A9 9 0 0 1 20.91 10.75' }],
]

/**
 * A dashed circle.
 */
export const CircleDashed = createAnimatedIcon({ name: 'CircleDashed', iconNode, ...ownMotion })
