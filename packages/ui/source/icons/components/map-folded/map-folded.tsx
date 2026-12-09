import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/map-folded/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z' }],
  ['path', { d: 'M9 3v15' }],
  ['path', { d: 'M15 6v15' }],
]

/**
 * A map.
 */
export const MapFolded = createAnimatedIcon({ name: 'MapFolded', iconNode, ...ownMotion })
