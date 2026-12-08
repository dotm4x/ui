import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-v/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M7.05 4.3L12 19.7L16.95 4.3' }]]

/**
 * The letter V.
 */
export const LetterV = createAnimatedIcon({ name: 'LetterV', iconNode, ...ownMotion })
