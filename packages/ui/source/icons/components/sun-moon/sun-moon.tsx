import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sun-moon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M16.96 14.35A5.27 5.27 0 1 1 10.45 7.84a4.34 4.34 0 0 0 6.51 6.51z' }],
  [
    'path',
    {
      d: 'M21.2 12L22.8 12M18.51 18.51L19.64 19.64M12 21.2L12 22.8M5.49 18.51L4.36 19.64M2.8 12L1.2 12M5.49 5.49L4.36 4.36M12 2.8L12 1.2M18.51 5.49L19.64 4.36',
    },
  ],
]

/**
 * Day and night.
 */
export const SunMoon = createAnimatedIcon({ name: 'SunMoon', iconNode, ...ownMotion })
