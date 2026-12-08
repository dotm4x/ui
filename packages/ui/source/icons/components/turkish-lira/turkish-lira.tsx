import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/turkish-lira/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M9.8 4.3L9.8 19.7M6.5 10.9L16.4 7.6M6.5 14.75L16.4 11.45M15.3 9.8C15.3 15.3 13.1 18.6 9.8 19.7',
    },
  ],
]

/**
 * The turkish lira symbol.
 */
export const TurkishLira = createAnimatedIcon({ name: 'TurkishLira', iconNode, ...ownMotion })
