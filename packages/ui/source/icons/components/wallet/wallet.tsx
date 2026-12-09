import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wallet/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v13a3 3 0 0 0 3 3h14a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1H5',
    },
  ],
  ['path', { d: 'M17 14h.01' }],
]

/**
 * A wallet.
 */
export const Wallet = createAnimatedIcon({ name: 'Wallet', iconNode, ...ownMotion })
