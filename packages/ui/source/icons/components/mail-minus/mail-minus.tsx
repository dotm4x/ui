import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8' }],
  ['path', { d: 'M3 7l9 7 9-7' }],
  ['path', { d: 'M15.5 17h5.0' }],
]

/**
 * Removes an email.
 */
export const MailMinus = createAnimatedIcon({ name: 'MailMinus', iconNode, ...ownMotion })
