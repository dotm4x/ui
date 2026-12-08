import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/phone-call/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z',
    },
  ],
  ['path', { d: 'M14.5 6a4 4 0 0 1 3.5 3.5' }],
  ['path', { d: 'M14.5 2.5a7.5 7.5 0 0 1 7 7' }],
]

/**
 * A call in progress.
 */
export const PhoneCall = createAnimatedIcon({ name: 'PhoneCall', iconNode, ...ownMotion })
