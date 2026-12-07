import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The cross winds back and snaps round.
  animation: [
    {
      keyframes: {
        transform: [
          'rotate(0deg) scale(1)',
          'rotate(-35deg) scale(0.75)',
          'rotate(20deg) scale(1.25)',
          'rotate(0deg) scale(1)',
        ],
      },
      duration: 0.65,
    },
  ],
  morph: [
    [6, 6, 9, 9, 12, 12, 15, 15, 18, 18],
    [18, 6, 15, 9, 12, 12, 9, 15, 6, 18],
    [12, 12, 12, 12, 12, 12, 12, 12, 12, 12],
  ],
}
