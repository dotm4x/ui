import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-down-to-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3L12 16' }],
  ['path', { d: 'M8 12l4 4 4 -4' }],
  ['path', { d: 'M4 21h16' }],
]

/**
 * Goes down to the end.
 */
export const ArrowDownToLine = createAnimatedIcon({
  name: 'ArrowDownToLine',
  iconNode,
  ...ownMotion,
})
