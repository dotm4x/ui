import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/receipt-turkish-lira/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14v18l-2.5-1.5-2 1.5-2.5-1.5-2.5 1.5-2-1.5L5 21z' }],
  ['path', { d: 'M11 7L11 14M9.5 10L14 8.5M9.5 11.75L14 10.25M13.5 9.5C13.5 12 12.5 13.5 11 14' }],
]

/**
 * A turkish lira receipt.
 */
export const ReceiptTurkishLira = createAnimatedIcon({
  name: 'ReceiptTurkishLira',
  iconNode,
  ...ownMotion,
})
