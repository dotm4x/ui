import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/trophy/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 4h10v6a5 5 0 0 1-10 0z' }],
  ['path', { d: 'M7 6H4a3 3 0 0 0 3 4' }],
  ['path', { d: 'M17 6h3a3 3 0 0 1-3 4' }],
  ['path', { d: 'M12 15v5' }],
  ['path', { d: 'M8 20h8' }],
]

/**
 * A trophy.
 */
export const Trophy = createAnimatedIcon({ name: 'Trophy', iconNode, ...ownMotion })
