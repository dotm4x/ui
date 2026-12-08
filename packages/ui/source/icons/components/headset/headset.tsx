import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/headset/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 15v-3a8 8 0 0 1 16 0v3' }],
  ['path', { d: 'M19 19c0 2-3 2.5-6 2.5' }],
  ['rect', { x: 3, y: 13, width: 4, height: 6, rx: 1 }],
  ['rect', { x: 17, y: 13, width: 4, height: 6, rx: 1 }],
]

/**
 * A headset.
 */
export const Headset = createAnimatedIcon({ name: 'Headset', iconNode, ...ownMotion })
