import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/receipt-euro/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14v18l-2.5-1.5-2 1.5-2.5-1.5-2.5 1.5-2-1.5L5 21z' }],
  [
    'path',
    {
      d: 'M14 8.5C12.5 6.5 10 7.5 10 10.5C10 13.5 12.5 14.5 14 12.5M9.5 9.75L13 9.75M9.5 11.25L13 11.25',
    },
  ],
]

/**
 * A euro receipt.
 */
export const ReceiptEuro = createAnimatedIcon({ name: 'ReceiptEuro', iconNode, ...ownMotion })
