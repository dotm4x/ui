import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tornado/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16' }],
  ['path', { d: 'M6 8h12' }],
  ['path', { d: 'M8 12h8' }],
  ['path', { d: 'M9.5 16h5' }],
  ['path', { d: 'M11 20h2' }],
]

/**
 * A tornado.
 */
export const Tornado = createAnimatedIcon({ name: 'Tornado', iconNode, ...ownMotion })
