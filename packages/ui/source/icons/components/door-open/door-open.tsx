import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/door-open/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M6 21V4l8-1v18' }],
  ['path', { d: 'M14 4h4v17' }],
  ['path', { d: 'M11 12h.01' }],
]

/**
 * An open door.
 */
export const DoorOpen = createAnimatedIcon({ name: 'DoorOpen', iconNode, ...ownMotion })
