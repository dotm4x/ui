import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/spell-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 16l4-10 4 10' }],
  ['path', { d: 'M4.5 12h5' }],
  ['path', { d: 'M14 17l3 3 5-6' }],
]

/**
 * Checks spelling.
 */
export const SpellCheck = createAnimatedIcon({ name: 'SpellCheck', iconNode, ...ownMotion })
