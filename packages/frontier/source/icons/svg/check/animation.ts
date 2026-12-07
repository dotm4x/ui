import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The check ducks and punches out.
  animation: [
    {
      keyframes: {
        transform: [
          'scale(1) rotate(0deg)',
          'scale(0.65) rotate(-18deg)',
          'scale(1.35) rotate(10deg)',
          'scale(0.92) rotate(-3deg)',
          'scale(1) rotate(0deg)',
        ],
      },
      duration: 0.75,
    },
  ],
  morph: [
    [4, 12, 5.25, 13.25, 6.5, 14.5, 7.75, 15.75, 9, 17],
    [9, 17, 11.75, 14.25, 14.5, 11.5, 17.25, 8.75, 20, 6],
    [9, 17, 9, 17, 9, 17, 9, 17, 9, 17],
  ],
}
