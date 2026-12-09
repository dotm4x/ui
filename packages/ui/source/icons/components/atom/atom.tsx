import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/atom/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 1.5 }],
  ['path', { d: 'M12 3c2 0 4 4 4 9s-2 9-4 9-4-4-4-9 2-9 4-9z' }],
  ['path', { d: 'M4.2 7.5c1-1.7 5.5-1.6 9.8.9s7 6.2 6 7.9-5.5 1.6-9.8-.9-7-6.2-6-7.9z' }],
  ['path', { d: 'M19.8 7.5c1 1.7-1.7 5.4-6 7.9s-8.8 2.6-9.8.9 1.7-5.4 6-7.9 8.8-2.6 9.8-.9z' }],
]

/**
 * An atom.
 */
export const Atom = createAnimatedIcon({ name: 'Atom', iconNode, ...ownMotion })
