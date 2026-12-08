import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/receipt-cent/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14v18l-2.5-1.5-2 1.5-2.5-1.5-2.5 1.5-2-1.5L5 21z' }],
  ['path', { d: 'M13.5 8.5C12.5 7 10.5 7.5 10.5 10.5C10.5 13.5 12.5 14 13.5 12.5M12 6.5L12 14.5' }],
]

/**
 * A cent receipt.
 */
export const ReceiptCent = createAnimatedIcon({ name: 'ReceiptCent', iconNode, ...ownMotion })
