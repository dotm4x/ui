import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/images/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 7, y: 3, width: 14, height: 14, rx: 2 }],
  ['circle', { cx: 11.5, cy: 7.5, r: 1 }],
  ['path', { d: 'M21 13l-4-4-8 8' }],
  ['path', { d: 'M3 7v12a2 2 0 0 0 2 2h12' }],
]

/**
 * A gallery.
 */
export const Images = createAnimatedIcon({ name: 'Images', iconNode, ...ownMotion })
