import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The plus spins a full turn.
  animation: [
    {
      keyframes: {
        transform: [
          'rotate(0deg) scale(1)',
          'rotate(200deg) scale(1.25)',
          'rotate(360deg) scale(1)',
        ],
      },
      duration: 0.65,
    },
  ],
  morph: [
    [5, 12, 8.5, 12, 12, 12, 15.5, 12, 19, 12],
    [12, 5, 12, 8.5, 12, 12, 12, 15.5, 12, 19],
    [12, 12, 12, 12, 12, 12, 12, 12, 12, 12],
  ],
}
