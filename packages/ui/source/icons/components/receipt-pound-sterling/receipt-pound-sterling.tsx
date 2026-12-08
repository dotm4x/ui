import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/receipt-pound-sterling/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14v18l-2.5-1.5-2 1.5-2.5-1.5-2.5 1.5-2-1.5L5 21z' }],
  ['path', { d: 'M14 8.5C13.5 7 10.5 6.75 10.75 9L11 14M9.75 14L14.25 14M10 10.75L13 10.75' }],
]

/**
 * A pound sterling receipt.
 */
export const ReceiptPoundSterling = createAnimatedIcon({
  name: 'ReceiptPoundSterling',
  iconNode,
  ...ownMotion,
})
