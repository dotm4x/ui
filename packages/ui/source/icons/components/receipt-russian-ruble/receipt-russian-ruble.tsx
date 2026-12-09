import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/receipt-russian-ruble/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14v18l-2.5-1.5-2 1.5-2.5-1.5-2.5 1.5-2-1.5L5 21z' }],
  ['path', { d: 'M10.5 14L10.5 7L12.5 7C15 7 15 11 12.5 11L10.5 11M9.5 12.5L13.5 12.5' }],
]

/**
 * A russian ruble receipt.
 */
export const ReceiptRussianRuble = createAnimatedIcon({
  name: 'ReceiptRussianRuble',
  iconNode,
  ...ownMotion,
})
