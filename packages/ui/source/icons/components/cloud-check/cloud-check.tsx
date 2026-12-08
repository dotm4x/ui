import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5A3.8 3.8 0 0 1 17.5 18z' }],
  ['path', { d: 'M8.4 13l2.25 2.25 4.5 -4.5' }],
]

/**
 * Synced.
 */
export const CloudCheck = createAnimatedIcon({ name: 'CloudCheck', iconNode, ...ownMotion })
