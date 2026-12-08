import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panels-left-bottom/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9 3v18' }],
  ['path', { d: 'M9 15h12' }],
]

/**
 * A side and bottom layout.
 */
export const PanelsLeftBottom = createAnimatedIcon({
  name: 'PanelsLeftBottom',
  iconNode,
  ...ownMotion,
})
