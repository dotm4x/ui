import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gamepad/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 7, width: 20, height: 11, rx: 5 }],
  ['path', { d: 'M8 10.5v4' }],
  ['path', { d: 'M6 12.5h4' }],
  ['path', { d: 'M15 11.5h.01' }],
  ['path', { d: 'M18 13.5h.01' }],
]

/**
 * A game controller.
 */
export const Gamepad = createAnimatedIcon({ name: 'Gamepad', iconNode, ...ownMotion })
