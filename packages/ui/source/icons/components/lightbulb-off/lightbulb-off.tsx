import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lightbulb-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 17c0-3-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5-3 8z' }],
  ['path', { d: 'M10 21h4' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Ideas off.
 */
export const LightbulbOff = createAnimatedIcon({ name: 'LightbulbOff', iconNode, ...ownMotion })
