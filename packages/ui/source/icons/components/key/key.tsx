import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/key/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 8, cy: 15, r: 5 }],
  ['path', { d: 'M11.5 11.5L20 3' }],
  ['path', { d: 'M16 7l3 3' }],
]

/**
 * A key.
 */
export const Key = createAnimatedIcon({ name: 'Key', iconNode, ...ownMotion })
