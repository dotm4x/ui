import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wallet-cards/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 16, rx: 2 }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M7 5V3h10v2' }],
  ['path', { d: 'M15 15h2' }],
]

/**
 * Cards in a wallet.
 */
export const WalletCards = createAnimatedIcon({ name: 'WalletCards', iconNode, ...ownMotion })
