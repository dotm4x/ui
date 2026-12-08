import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-dashed-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3a2 2 0 0 0-2 2' }],
  ['path', { d: 'M9 3h1' }],
  ['path', { d: 'M14 3h1' }],
  ['path', { d: 'M19 3a2 2 0 0 1 2 2' }],
  ['path', { d: 'M21 9v1' }],
  ['path', { d: 'M21 14v1' }],
  ['path', { d: 'M21 19a2 2 0 0 1-2 2' }],
  ['path', { d: 'M14 21h1' }],
  ['path', { d: 'M9 21h1' }],
  ['path', { d: 'M5 21a2 2 0 0 1-2-2' }],
  ['path', { d: 'M3 14v1' }],
  ['path', { d: 'M3 9v1' }],
  ['path', { d: 'M13.5 13.5L16 16' }],
  ['circle', { cx: 11, cy: 11, r: 3 }],
]

/**
 * Searches a dashed box.
 */
export const SquareDashedSearch = createAnimatedIcon({
  name: 'SquareDashedSearch',
  iconNode,
  ...ownMotion,
})
