import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8' }],
  ['path', { d: 'M3 7l9 7 9-7' }],
  ['path', { d: 'M15.8 17l2.0 2.0 4.0 -4.0' }],
]

/**
 * An email that was sent.
 */
export const MailCheck = createAnimatedIcon({ name: 'MailCheck', iconNode, ...ownMotion })
