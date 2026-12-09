import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/key-round/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 8, cy: 8, r: 5 }],
  ['path', { d: 'M11.5 11.5L20 20' }],
  ['path', { d: 'M16 16l-2.5 2.5' }],
  ['path', { d: 'M8 8h.01' }],
]

/**
 * A round key.
 */
export const KeyRound = createAnimatedIcon({ name: 'KeyRound', iconNode, ...ownMotion })
