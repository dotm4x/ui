import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-w/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M6.5 4.3L9.25 19.7L12 9.8L14.75 19.7L17.5 4.3' }]]

/**
 * The letter W.
 */
export const LetterW = createAnimatedIcon({ name: 'LetterW', iconNode, ...ownMotion })
