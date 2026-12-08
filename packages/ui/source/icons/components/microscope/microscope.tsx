import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/microscope/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 21h14' }],
  ['path', { d: 'M9 3h4v9H9z' }],
  ['path', { d: 'M13 6a7 7 0 0 1 0 14' }],
  ['path', { d: 'M8 16h6' }],
  ['path', { d: 'M11 12v1.5' }],
]

/**
 * A microscope.
 */
export const Microscope = createAnimatedIcon({ name: 'Microscope', iconNode, ...ownMotion })
