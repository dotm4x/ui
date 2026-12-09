import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/badge-swiss-franc/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M12 2.5 L15.14 4.42 L18.72 5.28 L19.58 8.86 L21.5 12 L19.58 15.14 L18.72 18.72 L15.14 19.58 L12 21.5 L8.86 19.58 L5.28 18.72 L4.42 15.14 L2.5 12 L4.42 8.86 L5.28 5.28 L8.86 4.42z',
    },
  ],
  ['path', { d: 'M13.8 7.8L9.6 7.8L9.6 16.2M9.6 11.4L13.2 11.4M9 13.8L12.6 13.8' }],
]

/**
 * A swiss franc badge.
 */
export const BadgeSwissFranc = createAnimatedIcon({
  name: 'BadgeSwissFranc',
  iconNode,
  ...ownMotion,
})
