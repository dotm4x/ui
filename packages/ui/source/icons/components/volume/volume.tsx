import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/volume/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 5 6.5 9H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h2.5L11 19Z' }],
  ['path', { d: 'M15.5 9a4.5 4.5 0 0 1 0 6' }],
  ['path', { d: 'M18.5 6a9 9 0 0 1 0 12' }],
]

/**
 * Represents sound.
 */
export const Volume = createAnimatedIcon({ name: 'Volume', iconNode, ...ownMotion })
