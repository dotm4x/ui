import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cpu/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 5, width: 14, height: 14, rx: 2 }],
  ['rect', { x: 9, y: 9, width: 6, height: 6, rx: 1 }],
  ['path', { d: 'M9 2v3' }],
  ['path', { d: 'M15 2v3' }],
  ['path', { d: 'M9 19v3' }],
  ['path', { d: 'M15 19v3' }],
  ['path', { d: 'M2 9h3' }],
  ['path', { d: 'M2 15h3' }],
  ['path', { d: 'M19 9h3' }],
  ['path', { d: 'M19 15h3' }],
]

/**
 * A processor.
 */
export const Cpu = createAnimatedIcon({ name: 'Cpu', iconNode, ...ownMotion })
