import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The star spins up and bursts.
  animation: [
    {
      keyframes: {
        transform: [
          'rotate(0deg) scale(1)',
          'rotate(-30deg) scale(0.75)',
          'rotate(15deg) scale(1.22)',
          'rotate(0deg) scale(1)',
        ],
      },
      duration: 0.75,
    },
  ],
}
