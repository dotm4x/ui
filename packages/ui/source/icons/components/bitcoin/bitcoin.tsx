import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bitcoin/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M7.6 19.7L7.6 4.3L12.55 4.3C17.5 4.3 17.5 11.45 12.55 11.45L7.6 11.45M12.55 11.45C18.6 11.45 18.6 19.7 12.55 19.7L7.6 19.7M10.35 2.1L10.35 4.3M13.65 2.1L13.65 4.3M10.35 19.7L10.35 21.9M13.65 19.7L13.65 21.9',
    },
  ],
]

/**
 * The bitcoin symbol.
 */
export const Bitcoin = createAnimatedIcon({ name: 'Bitcoin', iconNode, ...ownMotion })
