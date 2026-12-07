import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/picture/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z' }],
  ['path', { d: 'm4 17 5-5 4 4 3-3 4 4' }],
  ['path', { d: 'M15.500 8.500h.01' }],
]

/**
 * A picture.
 */
export const Picture = createAnimatedIcon({ name: 'Picture', iconNode, ...ownMotion })
