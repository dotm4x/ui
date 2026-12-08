import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flask-round/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3h4' }],
  ['path', { d: 'M10.5 3v5.2a6 6 0 1 0 3 0V3' }],
  ['path', { d: 'M7.5 15h9' }],
]

/**
 * A round flask.
 */
export const FlaskRound = createAnimatedIcon({ name: 'FlaskRound', iconNode, ...ownMotion })
