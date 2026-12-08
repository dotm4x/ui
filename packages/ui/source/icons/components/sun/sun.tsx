import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sun/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 4 }],
  ['path', { d: 'M12 3v2' }],
  ['path', { d: 'M12 19v2' }],
  ['path', { d: 'M3 12h2' }],
  ['path', { d: 'M19 12h2' }],
  ['path', { d: 'm5.6 5.6 1.4 1.4' }],
  ['path', { d: 'm17 17 1.4 1.4' }],
  ['path', { d: 'm5.6 18.4 1.4-1.4' }],
  ['path', { d: 'm17 7 1.4-1.4' }],
]

/**
 * Represents the light theme or day.
 */
export const Sun = createAnimatedIcon({ name: 'Sun', iconNode, ...ownMotion })
