import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/fan/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 2 }],
  ['path', { d: 'M12 10c-2-3-1-7 2-7s3 4 0 7' }],
  ['path', { d: 'M14 13c4 0 6 3 4.5 5.5S14 18 13 14' }],
  ['path', { d: 'M10 13c-2 3-6 4-7.5 1.5S5 10 10 11' }],
]

/**
 * A fan.
 */
export const Fan = createAnimatedIcon({ name: 'Fan', iconNode, ...ownMotion })
