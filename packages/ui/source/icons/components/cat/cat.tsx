import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cat/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 11V3l5 4a10 10 0 0 1 6 0l5-4v8c1 6-3 10-8 10s-9-4-8-10z' }],
  ['path', { d: 'M9 12h.01M15 12h.01' }],
  ['path', { d: 'M11 16l1 1 1-1' }],
]

/**
 * A cat.
 */
export const Cat = createAnimatedIcon({ name: 'Cat', iconNode, ...ownMotion })
