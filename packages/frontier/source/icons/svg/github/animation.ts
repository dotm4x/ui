import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The cat shakes its head.
  animation: [
    {
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-12deg)',
          'rotate(9deg)',
          'rotate(-4deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.7,
    },
  ],
}
