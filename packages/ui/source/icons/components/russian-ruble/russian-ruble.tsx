import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/russian-ruble/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M8.7 19.7L8.7 4.3L13.1 4.3C18.6 4.3 18.6 13.1 13.1 13.1L8.7 13.1M6.5 16.4L15.3 16.4' },
  ],
]

/**
 * The russian ruble symbol.
 */
export const RussianRuble = createAnimatedIcon({ name: 'RussianRuble', iconNode, ...ownMotion })
