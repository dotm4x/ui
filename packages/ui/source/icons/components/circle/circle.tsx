import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['circle', { cx: 12, cy: 12, r: 9 }]]

/**
 * Represents an empty marker or a radio.
 */
export const Circle = createAnimatedIcon({ name: 'Circle', iconNode, ...ownMotion })
