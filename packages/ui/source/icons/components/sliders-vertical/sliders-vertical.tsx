import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sliders-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3v9M6 18v3' }],
  ['path', { d: 'M12 3v2M12 11v10' }],
  ['path', { d: 'M18 3v7M18 16v5' }],
  ['circle', { cx: 6, cy: 15, r: 2.5 }],
  ['circle', { cx: 12, cy: 8, r: 2.5 }],
  ['circle', { cx: 18, cy: 13, r: 2.5 }],
]

/**
 * Adjusts values.
 */
export const SlidersVertical = createAnimatedIcon({
  name: 'SlidersVertical',
  iconNode,
  ...ownMotion,
})
