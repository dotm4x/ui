import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The moon rocks to sleep.
  animation: [
    {
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-28deg)',
          'rotate(14deg)',
          'rotate(-6deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.95,
    },
  ],
}
