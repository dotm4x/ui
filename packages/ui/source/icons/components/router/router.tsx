import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/router/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 14, width: 18, height: 6, rx: 2 }],
  ['path', { d: 'M7 17h.01' }],
  ['path', { d: 'M11 17h.01' }],
  ['path', { d: 'M17 14v-4' }],
  ['path', { d: 'M14 7.5a4 4 0 0 1 6 0' }],
]

/**
 * A router.
 */
export const Router = createAnimatedIcon({ name: 'Router', iconNode, ...ownMotion })
