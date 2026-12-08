import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The arrow shoots up and springs back.
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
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
      origin: '12px 12px',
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
  ],
  morph: [
    [12, 5, 12, 8.5, 12, 12, 12, 15.5, 12, 19],
    [6, 11, 7.5, 9.5, 9, 8, 10.5, 6.5, 12, 5],
    [18, 11, 16.5, 9.5, 15, 8, 13.5, 6.5, 12, 5],
  ],
}
