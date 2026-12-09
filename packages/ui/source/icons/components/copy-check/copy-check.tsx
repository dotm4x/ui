import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/copy-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 8, width: 13, height: 13, rx: 2 }],
  ['path', { d: 'M4 16V5a2 2 0 0 1 2-2h11' }],
  ['path', { d: 'M10.9 14.5l2.25 2.25 4.5 -4.5' }],
]

/**
 * A copy that worked.
 */
export const CopyCheck = createAnimatedIcon({ name: 'CopyCheck', iconNode, ...ownMotion })
