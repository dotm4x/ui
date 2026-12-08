import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail-open/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10v9a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-9l-9-7z' }],
  ['path', { d: 'M3 10l9 6 9-6' }],
]

/**
 * An opened email.
 */
export const MailOpen = createAnimatedIcon({ name: 'MailOpen', iconNode, ...ownMotion })
