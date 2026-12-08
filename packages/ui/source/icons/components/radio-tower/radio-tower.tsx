import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/radio-tower/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 9, r: 1.5 }],
  ['path', { d: 'M12 10.5L8 21M12 10.5L16 21M9.5 17h5' }],
  ['path', { d: 'M8 13a5.5 5.5 0 0 1 0-8M16 5a5.5 5.5 0 0 1 0 8' }],
  ['path', { d: 'M5 16a10 10 0 0 1 0-14M19 2a10 10 0 0 1 0 14' }],
]

/**
 * A radio tower.
 */
export const RadioTower = createAnimatedIcon({ name: 'RadioTower', iconNode, ...ownMotion })
