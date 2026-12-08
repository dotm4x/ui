import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/usb/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 9, width: 12, height: 12, rx: 2 }],
  ['rect', { x: 8, y: 3, width: 8, height: 6, rx: 1 }],
  ['path', { d: 'M10.5 6h.01M13.5 6h.01' }],
]

/**
 * A USB stick.
 */
export const Usb = createAnimatedIcon({ name: 'Usb', iconNode, ...ownMotion })
