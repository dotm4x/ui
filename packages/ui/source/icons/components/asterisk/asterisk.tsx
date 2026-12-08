import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/asterisk/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 5v14' }],
  ['path', { d: 'M6 8.5l12 7' }],
  ['path', { d: 'M18 8.5l-12 7' }],
]

/**
 * An asterisk.
 */
export const Asterisk = createAnimatedIcon({ name: 'Asterisk', iconNode, ...ownMotion })
