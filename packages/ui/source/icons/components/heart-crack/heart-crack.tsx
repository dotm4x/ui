import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/heart-crack/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 6a4.5 4.5 0 0 0-9 2.5c0 6 9 11.5 9 11.5l-2-6 3-3z' }],
  ['path', { d: 'M12 6a4.5 4.5 0 0 1 9 2.5c0 6-9 11.5-9 11.5' }],
]

/**
 * A broken heart.
 */
export const HeartCrack = createAnimatedIcon({ name: 'HeartCrack', iconNode, ...ownMotion })
