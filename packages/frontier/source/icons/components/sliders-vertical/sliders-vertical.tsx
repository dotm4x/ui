import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/sliders-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3v18' }],
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M18 3v18' }],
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
