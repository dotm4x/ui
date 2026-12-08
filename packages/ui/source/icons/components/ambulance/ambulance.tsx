import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ambulance/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 17H2V6h13v11H9' }],
  ['path', { d: 'M15 10h4l3 4v3h-2' }],
  ['path', { d: 'M8.5 8.5v5M6 11h5' }],
  ['circle', { cx: 6.5, cy: 17, r: 2 }],
  ['circle', { cx: 17.5, cy: 17, r: 2 }],
]

/**
 * An ambulance.
 */
export const Ambulance = createAnimatedIcon({ name: 'Ambulance', iconNode, ...ownMotion })
