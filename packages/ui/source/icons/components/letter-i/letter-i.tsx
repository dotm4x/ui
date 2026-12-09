import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-i/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M8.7 4.3L15.3 4.3M12 4.3L12 19.7M8.7 19.7L15.3 19.7' }]]

/**
 * The letter I.
 */
export const LetterI = createAnimatedIcon({ name: 'LetterI', iconNode, ...ownMotion })
