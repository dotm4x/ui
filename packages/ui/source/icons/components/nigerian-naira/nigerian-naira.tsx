import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/nigerian-naira/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7.6 19.7L7.6 4.3L16.4 19.7L16.4 4.3M6.5 9.8L17.5 9.8M6.5 14.2L17.5 14.2' }],
]

/**
 * The nigerian naira symbol.
 */
export const NigerianNaira = createAnimatedIcon({ name: 'NigerianNaira', iconNode, ...ownMotion })
