import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hard-drive/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 13, width: 18, height: 7, rx: 2 }],
  ['path', { d: 'M3 15l3-10a2 2 0 0 1 2-1h8a2 2 0 0 1 2 1l3 10' }],
  ['path', { d: 'M7 16.5h.01' }],
  ['path', { d: 'M11 16.5h.01' }],
]

/**
 * A disk.
 */
export const HardDrive = createAnimatedIcon({ name: 'HardDrive', iconNode, ...ownMotion })
