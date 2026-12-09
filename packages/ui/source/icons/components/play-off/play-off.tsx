import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/play-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 5.5v13a1 1 0 0 0 1.5.9l10.4-6.5a1 1 0 0 0 0-1.8L8.5 4.6A1 1 0 0 0 7 5.5Z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Play is off.
 */
export const PlayOff = createAnimatedIcon({ name: 'PlayOff', iconNode, ...ownMotion })
