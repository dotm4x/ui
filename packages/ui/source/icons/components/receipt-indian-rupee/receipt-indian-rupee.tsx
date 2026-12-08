import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/receipt-indian-rupee/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14v18l-2.5-1.5-2 1.5-2.5-1.5-2.5 1.5-2-1.5L5 21z' }],
  [
    'path',
    { d: 'M10 7.5L14 7.5M10 9.5L14 9.5M11 7.5C13.5 7.5 13.5 11.5 11 11.5L10.5 11.5L13.5 14' },
  ],
]

/**
 * A indian rupee receipt.
 */
export const ReceiptIndianRupee = createAnimatedIcon({
  name: 'ReceiptIndianRupee',
  iconNode,
  ...ownMotion,
})
