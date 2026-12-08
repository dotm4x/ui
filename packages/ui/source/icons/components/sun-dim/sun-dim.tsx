import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sun-dim/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 3 }],
  [
    'path',
    {
      d: 'M12 4h.01M20 12h.01M12 20h.01M4 12h.01M17.7 6.3h.01M17.7 17.7h.01M6.3 17.7h.01M6.3 6.3h.01',
    },
  ],
]

/**
 * A dim sun.
 */
export const SunDim = createAnimatedIcon({ name: 'SunDim', iconNode, ...ownMotion })
