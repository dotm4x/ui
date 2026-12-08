import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-heart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  [
    'path',
    {
      d: 'M12 17c-2-1.3-3.5-2.7-3.5-4.2a1.8 1.8 0 0 1 3.5-.5 1.8 1.8 0 0 1 3.5.5c0 1.5-1.5 2.9-3.5 4.2z',
    },
  ],
]

/**
 * A favorite folder.
 */
export const FolderHeart = createAnimatedIcon({ name: 'FolderHeart', iconNode, ...ownMotion })
