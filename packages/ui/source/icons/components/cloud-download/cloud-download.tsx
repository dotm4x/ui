import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-download/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 14a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5A3.8 3.8 0 0 1 17.5 14' }],
  ['path', { d: 'M12 11v10' }],
  ['path', { d: 'M8.5 17.5L12 21l3.5-3.5' }],
]

/**
 * Takes from the cloud.
 */
export const CloudDownload = createAnimatedIcon({ name: 'CloudDownload', iconNode, ...ownMotion })
