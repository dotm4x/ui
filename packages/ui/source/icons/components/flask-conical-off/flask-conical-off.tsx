import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flask-conical-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3h6' }],
  ['path', { d: 'M10 3v6l-6 10a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3' }],
  ['path', { d: 'M7.5 15h9' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Flask conical is off.
 */
export const FlaskConicalOff = createAnimatedIcon({
  name: 'FlaskConicalOff',
  iconNode,
  ...ownMotion,
})
