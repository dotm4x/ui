import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The arrow shoots left and springs back.
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-4px, 0px)',
          'translate(1.33333px, 0px)',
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
          'translate(-4px, 0px)',
          'translate(1.33333px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
  ],
  morph: [
    [5, 12, 8.5, 12, 12, 12, 15.5, 12, 19, 12],
    [11, 6, 9.5, 7.5, 8, 9, 6.5, 10.5, 5, 12],
    [11, 18, 9.5, 16.5, 8, 15, 6.5, 13.5, 5, 12],
  ],
}
