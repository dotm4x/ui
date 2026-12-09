import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/phone-forwarded/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z',
    },
  ],
  ['path', { d: 'M14 6L21 6' }],
  ['path', { d: 'M18 3l3 3 -3 3' }],
]

/**
 * A forwarded call.
 */
export const PhoneForwarded = createAnimatedIcon({ name: 'PhoneForwarded', iconNode, ...ownMotion })
