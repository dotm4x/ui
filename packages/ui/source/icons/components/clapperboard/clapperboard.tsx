import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clapperboard/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 10, width: 18, height: 11, rx: 2 }],
  ['path', { d: 'M3 9.2 L20.78 6.38 L20.25 3.03 L2.47 5.84z' }],
  ['path', { d: 'M7.15 8.54L8.79 4.84' }],
  ['path', { d: 'M11.59 7.84L13.23 4.14' }],
  ['path', { d: 'M16.04 7.14L17.68 3.43' }],
]

/**
 * A movie take.
 */
export const Clapperboard = createAnimatedIcon({ name: 'Clapperboard', iconNode, ...ownMotion })
