import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-h/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M7.6 4.3L7.6 19.7M16.4 4.3L16.4 19.7M7.6 12L16.4 12' }]]

/**
 * The letter H.
 */
export const LetterH = createAnimatedIcon({ name: 'LetterH', iconNode, ...ownMotion })
