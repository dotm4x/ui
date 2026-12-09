import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/frame/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M22 6H2' }],
  ['path', { d: 'M22 18H2' }],
  ['path', { d: 'M6 2v20' }],
  ['path', { d: 'M18 2v20' }],
]

/**
 * A frame.
 */
export const Frame = createAnimatedIcon({ name: 'Frame', iconNode, ...ownMotion })
