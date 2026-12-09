import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-z/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M7.6 4.3L16.4 4.3L7.6 19.7L16.4 19.7' }]]

/**
 * The letter Z.
 */
export const LetterZ = createAnimatedIcon({ name: 'LetterZ', iconNode, ...ownMotion })
