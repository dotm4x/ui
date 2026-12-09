import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/test-tube/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3h8' }],
  ['path', { d: 'M9 3v14a3 3 0 0 0 6 0V3' }],
  ['path', { d: 'M9 12h6' }],
]

/**
 * A test tube.
 */
export const TestTube = createAnimatedIcon({ name: 'TestTube', iconNode, ...ownMotion })
