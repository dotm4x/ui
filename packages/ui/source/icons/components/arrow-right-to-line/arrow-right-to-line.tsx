import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-right-to-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12L16 12' }],
  ['path', { d: 'M12 8l4 4 -4 4' }],
  ['path', { d: 'M21 4v16' }],
]

/**
 * Goes right to the end.
 */
export const ArrowRightToLine = createAnimatedIcon({
  name: 'ArrowRightToLine',
  iconNode,
  ...ownMotion,
})
