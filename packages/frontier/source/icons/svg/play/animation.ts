import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The triangle winds back and springs forward.
  animation: [
    {
      keyframes: {
        transform: [
          'translateX(0px) scale(1)',
          'translateX(-2px) scale(0.85)',
          'translateX(3px) scale(1.08)',
          'translateX(0px) scale(1)',
        ],
      },
      duration: 0.7,
    },
  ],
  morph: [
    [13, 15.7, 7, 19, 7, 5, 13, 8.3, 13, 8.3],
    [13, 8.3, 19.6, 12, 19.6, 12, 13, 15.7, 13, 15.7],
    [7, 12, 7, 12, 7, 12, 7, 12, 7, 12],
  ],
}
