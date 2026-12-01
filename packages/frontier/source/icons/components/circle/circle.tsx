import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [['circle', { cx: 12, cy: 12, r: 9 }]]

/**
 * Represents an empty marker or a radio.
 */
export const Circle = createAnimatedIcon({ name: 'Circle', iconNode, ...ownMotion })
