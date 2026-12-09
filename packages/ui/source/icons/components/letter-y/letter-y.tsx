import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-y/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M7.05 4.3L12 12L16.95 4.3M12 12L12 19.7' }]]

/**
 * The letter Y.
 */
export const LetterY = createAnimatedIcon({ name: 'LetterY', iconNode, ...ownMotion })
