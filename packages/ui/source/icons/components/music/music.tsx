import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/music/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 18V5l11-2v13' }],
  ['circle', { cx: 6, cy: 18, r: 3 }],
  ['circle', { cx: 17, cy: 16, r: 3 }],
]

/**
 * Music.
 */
export const Music = createAnimatedIcon({ name: 'Music', iconNode, ...ownMotion })
