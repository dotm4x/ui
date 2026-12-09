import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/voicemail/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 12, r: 3 }],
  ['circle', { cx: 18, cy: 12, r: 3 }],
  ['path', { d: 'M6 15h12' }],
]

/**
 * A voicemail.
 */
export const Voicemail = createAnimatedIcon({ name: 'Voicemail', iconNode, ...ownMotion })
