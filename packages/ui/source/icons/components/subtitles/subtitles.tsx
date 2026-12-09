import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/subtitles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
  ['path', { d: 'M6 12h4M14 12h4' }],
  ['path', { d: 'M6 16h6M16 16h2' }],
]

/**
 * Subtitles.
 */
export const Subtitles = createAnimatedIcon({ name: 'Subtitles', iconNode, ...ownMotion })
