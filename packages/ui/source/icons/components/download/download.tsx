import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/download/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4v12' }],
  ['path', { d: 'm7 11 5 5 5-5' }],
  ['path', { d: 'M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3' }],
]

/**
 * Brings a file or package to the device.
 */
export const Download = createAnimatedIcon({ name: 'Download', iconNode, ...ownMotion })
