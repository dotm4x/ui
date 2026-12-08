import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/plug/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 8h12v3a6 6 0 0 1-12 0z' }],
  ['path', { d: 'M9 3v5' }],
  ['path', { d: 'M15 3v5' }],
  ['path', { d: 'M12 17v4' }],
]

/**
 * A plug.
 */
export const Plug = createAnimatedIcon({ name: 'Plug', iconNode, ...ownMotion })
