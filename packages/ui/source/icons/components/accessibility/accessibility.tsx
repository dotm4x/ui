import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/accessibility/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 10 }],
  ['circle', { cx: 12, cy: 7, r: 1 }],
  ['path', { d: 'M7 10l5 1 5-1' }],
  ['path', { d: 'M12 11v3' }],
  ['path', { d: 'm9 18 3-4 3 4' }],
]

/**
 * Marks accessibility settings or information.
 */
export const Accessibility = createAnimatedIcon({ name: 'Accessibility', iconNode, ...ownMotion })
