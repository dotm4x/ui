import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panels-right-bottom/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M15 3v18' }],
  ['path', { d: 'M3 15h12' }],
]

/**
 * A side and bottom layout.
 */
export const PanelsRightBottom = createAnimatedIcon({
  name: 'PanelsRightBottom',
  iconNode,
  ...ownMotion,
})
