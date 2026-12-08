import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/projector/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 8, width: 20, height: 10, rx: 2 }],
  ['circle', { cx: 8, cy: 13, r: 3 }],
  ['path', { d: 'M15 11h3' }],
  ['path', { d: 'M6 18v2M18 18v2' }],
]

/**
 * A projector.
 */
export const Projector = createAnimatedIcon({ name: 'Projector', iconNode, ...ownMotion })
