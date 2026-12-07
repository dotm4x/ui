import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The clip swings.
  animation: [
    {
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-22deg)',
          'rotate(16deg)',
          'rotate(-8deg)',
          'rotate(3deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.85,
    },
  ],
}
