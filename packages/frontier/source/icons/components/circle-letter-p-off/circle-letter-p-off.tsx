import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-p-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.44 16.48L9.44 7.52L12.32 7.52C15.52 7.52 15.52 12.64 12.32 12.64L9.44 12.64' }],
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
