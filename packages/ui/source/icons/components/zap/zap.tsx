import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zap/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M13 3L4 14h7l-1 7 9-11h-7z' }]]

/**
 * Fast or powered.
 */
export const Zap = createAnimatedIcon({ name: 'Zap', iconNode, ...ownMotion })
