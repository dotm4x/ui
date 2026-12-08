import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pencil-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19z' }],
  ['path', { d: 'M14.5 6l3.5 3.5' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Pencil is off.
 */
export const PencilOff = createAnimatedIcon({ name: 'PencilOff', iconNode, ...ownMotion })
