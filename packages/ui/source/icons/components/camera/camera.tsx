import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/camera/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z' },
  ],
  ['circle', { cx: 12, cy: 13, r: 3.5 }],
]

/**
 * A camera.
 */
export const Camera = createAnimatedIcon({ name: 'Camera', iconNode, ...ownMotion })
