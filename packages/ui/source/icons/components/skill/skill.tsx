import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/skill/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 10c-2-1.5-5-2-9-1.5v10c4-.5 7 0 9 1.5' }],
  ['path', { d: 'M12 20c2-1.5 5-2 9-1.5V13M12 10c.6-.45 1.3-.8 2-1' }],
  ['path', { d: 'M12 10v10' }],
  [
    'path',
    { d: 'M18 2c.4 2.4 1.6 3.6 4 4-2.4.4-3.6 1.6-4 4-.4-2.4-1.6-3.6-4-4 2.4-.4 3.6-1.6 4-4z' },
  ],
]

/**
 * An open book with a spark, for something an assistant has learned.
 */
export const Skill = createAnimatedIcon({ name: 'Skill', iconNode, ...ownMotion })
