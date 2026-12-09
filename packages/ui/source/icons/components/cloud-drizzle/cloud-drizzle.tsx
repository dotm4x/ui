import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-drizzle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 15a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1-.5 7z' }],
  ['path', { d: 'M8 18.5v1' }],
  ['path', { d: 'M12 18.5v1' }],
  ['path', { d: 'M16 18.5v1' }],
  ['path', { d: 'M10 22v.01' }],
  ['path', { d: 'M14 22v.01' }],
]

/**
 * Light rain.
 */
export const CloudDrizzle = createAnimatedIcon({ name: 'CloudDrizzle', iconNode, ...ownMotion })
