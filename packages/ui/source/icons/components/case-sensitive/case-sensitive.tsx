import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/case-sensitive/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 19L8 5l5 14' }],
  ['path', { d: 'M5 14h6' }],
  ['path', { d: 'M21.5 12v7' }],
  ['circle', { cx: 18, cy: 15.5, r: 3.5 }],
]

/**
 * Matches the case.
 */
export const CaseSensitive = createAnimatedIcon({ name: 'CaseSensitive', iconNode, ...ownMotion })
