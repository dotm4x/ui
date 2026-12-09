import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-left-to-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12L8 12' }],
  ['path', { d: 'M12 8l-4 4 4 4' }],
  ['path', { d: 'M3 4v16' }],
]

/**
 * Goes left to the end.
 */
export const ArrowLeftToLine = createAnimatedIcon({
  name: 'ArrowLeftToLine',
  iconNode,
  ...ownMotion,
})
