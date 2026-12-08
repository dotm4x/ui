import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/angry/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9 11h.01M15 11h.01' }],
  ['path', { d: 'M7 7.5l3.5 1.5M17 7.5L13.5 9' }],
  ['path', { d: 'M8 17c1-1.5 2.5-2 4-2s3 .5 4 2' }],
]

/**
 * Angry.
 */
export const Angry = createAnimatedIcon({ name: 'Angry', iconNode, ...ownMotion })
