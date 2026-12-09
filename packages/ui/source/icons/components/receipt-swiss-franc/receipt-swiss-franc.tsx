import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/receipt-swiss-franc/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14v18l-2.5-1.5-2 1.5-2.5-1.5-2.5 1.5-2-1.5L5 21z' }],
  ['path', { d: 'M13.5 7L10 7L10 14M10 10L13 10M9.5 12L12.5 12' }],
]

/**
 * A swiss franc receipt.
 */
export const ReceiptSwissFranc = createAnimatedIcon({
  name: 'ReceiptSwissFranc',
  iconNode,
  ...ownMotion,
})
