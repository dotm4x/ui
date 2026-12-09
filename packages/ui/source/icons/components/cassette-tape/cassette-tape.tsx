import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cassette-tape/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
  ['circle', { cx: 8, cy: 11, r: 2 }],
  ['circle', { cx: 16, cy: 11, r: 2 }],
  ['path', { d: 'M6 19l1.5-4h9L18 19' }],
]

/**
 * A cassette.
 */
export const CassetteTape = createAnimatedIcon({ name: 'CassetteTape', iconNode, ...ownMotion })
