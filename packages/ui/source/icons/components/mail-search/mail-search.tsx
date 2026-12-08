import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8' }],
  ['path', { d: 'M3 7l9 7 9-7' }],
  ['path', { d: 'M19.5 18.5L21 20' }],
  ['circle', { cx: 17.5, cy: 16.5, r: 2.5 }],
]

/**
 * Searches email.
 */
export const MailSearch = createAnimatedIcon({ name: 'MailSearch', iconNode, ...ownMotion })
