import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The arrow shoots down and springs back.
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 4px)',
          'translate(0px, -1.33333px)',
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
          'translate(0px, 4px)',
          'translate(0px, -1.33333px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
  ],
  morph: [
    [12, 5, 12, 8.5, 12, 12, 12, 15.5, 12, 19],
    [6, 13, 7.5, 14.5, 9, 16, 10.5, 17.5, 12, 19],
    [18, 13, 16.5, 14.5, 15, 16, 13.5, 17.5, 12, 19],
  ],
}
