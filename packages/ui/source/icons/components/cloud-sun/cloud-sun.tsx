import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-sun/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 21a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10-1A3.7 3.7 0 0 1 14.5 21z' }],
  [
    'path',
    { d: 'M17 3.4V2.2M21.6 8h1.2M13.75 4.75L12.9 3.9M20.25 4.75L21.1 3.9M20.25 11.25L21.1 12.1' },
  ],
  ['circle', { cx: 17, cy: 8, r: 2 }],
]

/**
 * Partly sunny.
 */
export const CloudSun = createAnimatedIcon({ name: 'CloudSun', iconNode, ...ownMotion })
