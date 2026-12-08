import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/laugh/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9 9.5h.01M15 9.5h.01' }],
  ['path', { d: 'M7 13h10a5 5 0 0 1-10 0z' }],
]

/**
 * Laughing.
 */
export const Laugh = createAnimatedIcon({ name: 'Laugh', iconNode, ...ownMotion })
