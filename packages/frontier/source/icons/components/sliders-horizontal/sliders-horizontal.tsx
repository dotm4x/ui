import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/sliders-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7h18' }],
  ['path', { d: 'M3 17h18' }],
  ['circle', { cx: 9, cy: 7, r: 2.5 }],
  ['circle', { cx: 15, cy: 17, r: 2.5 }],
]

/**
 * Adjusts values.
 */
export const SlidersHorizontal = createAnimatedIcon({
  name: 'SlidersHorizontal',
  iconNode,
  ...ownMotion,
})
