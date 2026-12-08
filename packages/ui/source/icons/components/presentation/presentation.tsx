import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/presentation/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 12, rx: 2 }],
  ['path', { d: 'M2 3h20' }],
  ['path', { d: 'M12 15v2l-4 4M12 17l4 4' }],
  ['path', { d: 'M8 11l3-3 2 2 3-3' }],
]

/**
 * A presentation.
 */
export const Presentation = createAnimatedIcon({ name: 'Presentation', iconNode, ...ownMotion })
