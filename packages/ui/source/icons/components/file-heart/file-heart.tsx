import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-heart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  [
    'path',
    {
      d: 'M12 17c-2-1.3-3.5-2.7-3.5-4.2a1.8 1.8 0 0 1 3.5-.5 1.8 1.8 0 0 1 3.5.5c0 1.5-1.5 2.9-3.5 4.2z',
    },
  ],
]

/**
 * A favorite file.
 */
export const FileHeart = createAnimatedIcon({ name: 'FileHeart', iconNode, ...ownMotion })
