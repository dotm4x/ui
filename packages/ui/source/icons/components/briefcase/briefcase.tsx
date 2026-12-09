import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/briefcase/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 8, width: 18, height: 12, rx: 2 }],
  ['path', { d: 'M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3' }],
  ['path', { d: 'M3 13h18' }],
]

/**
 * Work.
 */
export const Briefcase = createAnimatedIcon({ name: 'Briefcase', iconNode, ...ownMotion })
