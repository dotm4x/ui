import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/external-link/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5' }],
  ['path', { d: 'M11 13L20 4' }],
  ['path', { d: 'M15.5 4h4.5v4.5' }],
]

/**
 * Opens somewhere else.
 */
export const ExternalLink = createAnimatedIcon({ name: 'ExternalLink', iconNode, ...ownMotion })
