import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mcp/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M3.87 20.13L6.34 17.66M6.7 10.94L6.34 11.29A4.5 4.5 0 0 0 12.71 17.66L13.06 17.3Z' },
  ],
  ['path', { d: 'M8.46 12.71L10.59 10.59M11.29 15.54L13.41 13.41' }],
  [
    'path',
    { d: 'M10.94 6.7L11.29 6.34A4.5 4.5 0 0 1 17.66 12.71L17.3 13.06ZM17.66 6.34L20.13 3.87' },
  ],
]

/**
 * A plug on its way into a socket, for a Model Context Protocol connection.
 */
export const Mcp = createAnimatedIcon({ name: 'Mcp', iconNode, ...ownMotion })
