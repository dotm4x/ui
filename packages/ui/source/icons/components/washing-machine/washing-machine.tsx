import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/washing-machine/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 2, width: 16, height: 20, rx: 2 }],
  ['circle', { cx: 12, cy: 14, r: 4 }],
  ['path', { d: 'M8 6h.01M11 6h.01' }],
  ['path', { d: 'M4 9h16' }],
]

/**
 * A washing machine.
 */
export const WashingMachine = createAnimatedIcon({ name: 'WashingMachine', iconNode, ...ownMotion })
