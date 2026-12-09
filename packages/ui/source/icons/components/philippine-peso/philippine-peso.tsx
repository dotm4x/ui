import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/philippine-peso/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M7.6 19.7L7.6 4.3L12.55 4.3C18.05 4.3 18.05 13.1 12.55 13.1L7.6 13.1M6.5 7.6L16.4 7.6M6.5 10.35L16.4 10.35',
    },
  ],
]

/**
 * The philippine peso symbol.
 */
export const PhilippinePeso = createAnimatedIcon({ name: 'PhilippinePeso', iconNode, ...ownMotion })
