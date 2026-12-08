import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/receipt-japanese-yen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14v18l-2.5-1.5-2 1.5-2.5-1.5-2.5 1.5-2-1.5L5 21z' }],
  [
    'path',
    { d: 'M10 7L12 10.5L14 7M12 10.5L12 14M10.25 11.25L13.75 11.25M10.25 12.75L13.75 12.75' },
  ],
]

/**
 * A japanese yen receipt.
 */
export const ReceiptJapaneseYen = createAnimatedIcon({
  name: 'ReceiptJapaneseYen',
  iconNode,
  ...ownMotion,
})
