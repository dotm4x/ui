import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mails/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 8, width: 16, height: 12, rx: 2 }],
  ['path', { d: 'M6 10l8 6 8-6' }],
  ['path', { d: 'M2 16V6a2 2 0 0 1 2-2h13' }],
]

/**
 * Several emails.
 */
export const Mails = createAnimatedIcon({ name: 'Mails', iconNode, ...ownMotion })
