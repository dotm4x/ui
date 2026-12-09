import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-p-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.36 16.48L9.36 7.52L12.24 7.52C15.44 7.52 15.44 12.64 12.24 12.64L9.36 12.64' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * The letter P in a circle, off.
 */
export const CircleLetterPOff = createAnimatedIcon({
  name: 'CircleLetterPOff',
  iconNode,
  ...ownMotion,
})
