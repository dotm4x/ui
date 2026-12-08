import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/menu/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 6h16' }],
  ['path', { d: 'M4 12h16' }],
  ['path', { d: 'M4 18h16' }],
]

/**
 * Opens a menu.
 */
export const Menu = createAnimatedIcon({ name: 'Menu', iconNode, ...ownMotion })
