import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-horizontal-justify-center/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v18' }],
  ['rect', { x: 5, y: 6, width: 4, height: 12, rx: 1 }],
  ['rect', { x: 15, y: 8, width: 4, height: 8, rx: 1 }],
]

/**
 * Aligns items to a vertical line.
 */
export const AlignHorizontalJustifyCenter = createAnimatedIcon({
  name: 'AlignHorizontalJustifyCenter',
  iconNode,
  ...ownMotion,
})
