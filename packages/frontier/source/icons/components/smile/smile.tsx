import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/smile/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['circle', { cx: 12, cy: 12, r: 10 }],
  ['path', { d: 'M8 14s1.5 2 4 2 4-2 4-2' }],
  ['path', { d: 'M9 9h.01' }],
  ['path', { d: 'M15 9h.01' }],
]

/**
 * A smiling face, for emoji and reactions.
 */
export const Smile = createAnimatedIcon({ name: 'Smile', iconNode, ...ownMotion })
