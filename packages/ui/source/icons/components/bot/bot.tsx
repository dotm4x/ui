import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 8V4H8' }],
  ['path', { d: 'M2 14h2' }],
  ['path', { d: 'M20 14h2' }],
  ['path', { d: 'M9 13v2' }],
  ['path', { d: 'M15 13v2' }],
  ['rect', { x: 4, y: 8, width: 16, height: 12, rx: 3 }],
]

/**
 * Marks an assistant, agent, or automation.
 */
export const Bot = createAnimatedIcon({ name: 'Bot', iconNode, ...ownMotion })
