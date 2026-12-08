import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail-alert/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8' }],
  ['path', { d: 'M3 7l9 7 9-7' }],
  ['path', { d: 'M18 13v4.5' }],
  ['path', { d: 'M18 20.5h.01' }],
]

/**
 * An email that needs attention.
 */
export const MailAlert = createAnimatedIcon({ name: 'MailAlert', iconNode, ...ownMotion })
