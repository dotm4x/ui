import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/snowflake/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 2v20' }],
  ['path', { d: 'M3.5 7l17 10' }],
  ['path', { d: 'M20.5 7l-17 10' }],
]

/**
 * Cold.
 */
export const Snowflake = createAnimatedIcon({ name: 'Snowflake', iconNode, ...ownMotion })
