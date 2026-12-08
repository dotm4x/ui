import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/radio/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 9, width: 18, height: 12, rx: 2 }],
  ['path', { d: 'M3 9l14-5' }],
  ['path', { d: 'M6 13h3M6 17h3' }],
  ['circle', { cx: 15, cy: 15, r: 3 }],
]

/**
 * A radio.
 */
export const Radio = createAnimatedIcon({ name: 'Radio', iconNode, ...ownMotion })
