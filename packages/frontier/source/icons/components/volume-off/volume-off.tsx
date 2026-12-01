import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/volume-off/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M11 5 6.5 9H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h2.5L11 19Z' }],
  ['path', { d: 'm16 9.5 5 5' }],
  ['path', { d: 'm21 9.5-5 5' }],
]

/**
 * Represents muted sound.
 */
export const VolumeOff = createAnimatedIcon({ name: 'VolumeOff', iconNode, ...ownMotion })
