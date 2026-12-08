import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/frown/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9 9.5h.01M15 9.5h.01' }],
  ['path', { d: 'M8 16c1-1.5 2.5-2 4-2s3 .5 4 2' }],
]

/**
 * Sad.
 */
export const Frown = createAnimatedIcon({ name: 'Frown', iconNode, ...ownMotion })
