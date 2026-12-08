import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/phone-missed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z',
    },
  ],
  ['path', { d: 'M15.5 3.5l5.0 5.0' }],
  ['path', { d: 'M20.5 3.5l-5.0 5.0' }],
]

/**
 * A missed call.
 */
export const PhoneMissed = createAnimatedIcon({ name: 'PhoneMissed', iconNode, ...ownMotion })
