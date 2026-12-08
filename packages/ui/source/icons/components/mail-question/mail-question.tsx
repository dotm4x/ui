import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail-question/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8' }],
  ['path', { d: 'M3 7l9 7 9-7' }],
  ['path', { d: 'M17 15.5a1.3 1.3 0 1 1 1.8 1.2c-.4.2-.6.5-.6 1' }],
  ['path', { d: 'M18.2 20.5h.01' }],
]

/**
 * An unknown email.
 */
export const MailQuestion = createAnimatedIcon({ name: 'MailQuestion', iconNode, ...ownMotion })
