import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/qr-matrix/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 7, height: 7, rx: 1 }],
  ['rect', { x: 14, y: 3, width: 7, height: 7, rx: 1 }],
  ['rect', { x: 3, y: 14, width: 7, height: 7, rx: 1 }],
  ['path', { d: 'M14 14h3v3h-3zM21 14v.01M21 18v3h-3M14 21v.01' }],
]

/**
 * A QR code.
 */
export const QrMatrix = createAnimatedIcon({ name: 'QrMatrix', iconNode, ...ownMotion })
