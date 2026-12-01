import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The arrow shoots up and springs back.
  animation: [
    {
      parts: [1],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -4px)',
          'translate(0px, 1.33333px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0px, 1px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.08,
      duration: 0.7,
    },
  ],
  morph: [
    [12, 5, 12, 8.5, 12, 12, 12, 15.5, 12, 19],
    [6, 11, 7.5, 9.5, 9, 8, 10.5, 6.5, 12, 5],
    [18, 11, 16.5, 9.5, 15, 8, 13.5, 6.5, 12, 5],
  ],
}
