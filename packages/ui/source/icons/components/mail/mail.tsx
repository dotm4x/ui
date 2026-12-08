import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mail/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 14, rx: 3 }],
  ['path', { d: 'm4 8 8 6 8-6' }],
]

/**
 * Represents email.
 */
export const Mail = createAnimatedIcon({ name: 'Mail', iconNode, ...ownMotion })
