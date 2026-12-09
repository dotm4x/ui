import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gift/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 8, width: 18, height: 4, rx: 1 }],
  ['path', { d: 'M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8' }],
  ['path', { d: 'M12 8v13' }],
  ['path', { d: 'M12 8C9 8 7 7 7 5.5S8.5 3 10 3c1.5 0 2 3 2 5 0-2 .5-5 2-5s3 1 3 2.5S15 8 12 8' }],
]

/**
 * A present.
 */
export const Gift = createAnimatedIcon({ name: 'Gift', iconNode, ...ownMotion })
