import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-n/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M7.6 19.7L7.6 4.3L16.4 19.7L16.4 4.3' }]]

/**
 * The letter N.
 */
export const LetterN = createAnimatedIcon({ name: 'LetterN', iconNode, ...ownMotion })
