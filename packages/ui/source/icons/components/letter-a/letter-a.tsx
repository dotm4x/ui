import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-a/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M6.5 19.7L12 4.3L17.5 19.7M8.7 14.2L15.3 14.2' }]]

/**
 * The letter A.
 */
export const LetterA = createAnimatedIcon({ name: 'LetterA', iconNode, ...ownMotion })
