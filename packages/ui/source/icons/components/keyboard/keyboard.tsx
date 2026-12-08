import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/keyboard/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 12, rx: 2 }],
  ['path', { d: 'M6 10h.01' }],
  ['path', { d: 'M10 10h.01' }],
  ['path', { d: 'M14 10h.01' }],
  ['path', { d: 'M18 10h.01' }],
  ['path', { d: 'M7 14h10' }],
]

/**
 * A keyboard.
 */
export const Keyboard = createAnimatedIcon({ name: 'Keyboard', iconNode, ...ownMotion })
