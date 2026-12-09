import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/eraser/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'm7 20-3.500-3.500a2 2 0 0 1 0-2.800l9-9a2 2 0 0 1 2.800 0l4 4a2 2 0 0 1 0 2.800L11 20z' },
  ],
  ['path', { d: 'm9 9 6.500 6.500' }],
  ['path', { d: 'M7 20h13' }],
]

/**
 * Removes formatting.
 */
export const Eraser = createAnimatedIcon({ name: 'Eraser', iconNode, ...ownMotion })
