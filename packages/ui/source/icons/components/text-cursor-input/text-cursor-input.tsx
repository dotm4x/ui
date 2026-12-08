import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/text-cursor-input/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 12, rx: 2 }],
  ['path', { d: 'M9 9v6' }],
  ['path', { d: 'M7.5 9h3M7.5 15h3' }],
]

/**
 * A text field.
 */
export const TextCursorInput = createAnimatedIcon({
  name: 'TextCursorInput',
  iconNode,
  ...ownMotion,
})
