import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/swiss-franc/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15.3 4.3L7.6 4.3L7.6 19.7M7.6 10.9L14.2 10.9M6.5 15.3L13.1 15.3' }],
]

/**
 * The swiss franc symbol.
 */
export const SwissFranc = createAnimatedIcon({ name: 'SwissFranc', iconNode, ...ownMotion })
