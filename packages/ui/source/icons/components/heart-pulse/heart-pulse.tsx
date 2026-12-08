import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/heart-pulse/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5c0 6-9 11.5-9 11.5z' }],
  ['path', { d: 'M6 12h3l1.5-3 3 6 1.5-3h3' }],
]

/**
 * A heartbeat.
 */
export const HeartPulse = createAnimatedIcon({ name: 'HeartPulse', iconNode, ...ownMotion })
