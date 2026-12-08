import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/banknote/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 12, rx: 2 }],
  ['circle', { cx: 12, cy: 12, r: 3 }],
  ['path', { d: 'M6 12h.01' }],
  ['path', { d: 'M18 12h.01' }],
]

/**
 * Cash.
 */
export const Banknote = createAnimatedIcon({ name: 'Banknote', iconNode, ...ownMotion })
