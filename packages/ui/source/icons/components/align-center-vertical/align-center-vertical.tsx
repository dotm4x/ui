import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-center-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v18' }],
  ['rect', { x: 6, y: 6, width: 12, height: 4, rx: 1 }],
  ['rect', { x: 8, y: 14, width: 8, height: 4, rx: 1 }],
]

/**
 * Centers.
 */
export const AlignCenterVertical = createAnimatedIcon({
  name: 'AlignCenterVertical',
  iconNode,
  ...ownMotion,
})
