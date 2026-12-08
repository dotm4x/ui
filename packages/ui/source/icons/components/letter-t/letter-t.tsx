import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-t/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M7.05 4.3L16.95 4.3M12 4.3L12 19.7' }]]

/**
 * The letter T.
 */
export const LetterT = createAnimatedIcon({ name: 'LetterT', iconNode, ...ownMotion })
