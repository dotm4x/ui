import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/clapperboard/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 10, width: 18, height: 11, rx: 2 }],
  ['path', { d: 'M3 10l-.5-3.5 17-3 .5 3.5z' }],
  ['path', { d: 'M8 6l3 3' }],
  ['path', { d: 'M13 5l3 3' }],
]

/**
 * A movie take.
 */
export const Clapperboard = createAnimatedIcon({ name: 'Clapperboard', iconNode, ...ownMotion })
