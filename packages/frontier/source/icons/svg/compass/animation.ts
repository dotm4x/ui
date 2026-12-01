import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The needle swings and settles north.
  animation: [
    {
      parts: [1],
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(120deg)',
          'rotate(-40deg)',
          'rotate(18deg)',
          'rotate(-6deg)',
          'rotate(0deg)',
        ],
      },
    },
  ],
}
