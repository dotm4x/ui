import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/japanese-yen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 4l6 8 6-8' }],
  ['path', { d: 'M12 12v9' }],
  ['path', { d: 'M7 13h10' }],
  ['path', { d: 'M7 17h10' }],
]

/**
 * Yen.
 */
export const JapaneseYen = createAnimatedIcon({ name: 'JapaneseYen', iconNode, ...ownMotion })
