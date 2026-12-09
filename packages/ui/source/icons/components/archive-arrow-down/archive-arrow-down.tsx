import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/archive-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 5, rx: 1 }],
  ['path', { d: 'M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8' }],
  ['path', { d: 'M12 12L12 18' }],
  ['path', { d: 'M9 15l3 3 3 -3' }],
]

/**
 * Archives downward.
 */
export const ArchiveArrowDown = createAnimatedIcon({
  name: 'ArchiveArrowDown',
  iconNode,
  ...ownMotion,
})
