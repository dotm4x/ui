import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/door-closed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17' }],
  ['path', { d: 'M14 12h.01' }],
]

/**
 * A closed door.
 */
export const DoorClosed = createAnimatedIcon({ name: 'DoorClosed', iconNode, ...ownMotion })
