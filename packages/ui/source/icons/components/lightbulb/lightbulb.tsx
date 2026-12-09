import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lightbulb/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 15c0-2-3-3-3-6a6 6 0 0 1 12 0c0 3-3 4-3 6z' }],
  ['path', { d: 'M10 18h4' }],
  ['path', { d: 'M11 21h2' }],
]

/**
 * Marks an idea, a tip, or advice.
 */
export const Lightbulb = createAnimatedIcon({ name: 'Lightbulb', iconNode, ...ownMotion })
