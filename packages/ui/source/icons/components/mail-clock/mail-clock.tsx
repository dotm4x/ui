import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail-clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8' }],
  ['path', { d: 'M3 7l9 7 9-7' }],
  ['path', { d: 'M17.5 15.5V17l1 1' }],
  ['circle', { cx: 17.5, cy: 17, r: 3.5 }],
]

/**
 * A scheduled email.
 */
export const MailClock = createAnimatedIcon({ name: 'MailClock', iconNode, ...ownMotion })
