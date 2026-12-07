import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The arrow shoots right and springs back.
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(4px, 0px)',
          'translate(-1.33333px, 0px)',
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
          'translate(4px, 0px)',
          'translate(-1.33333px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
  ],
  morph: [
    [5, 12, 8.5, 12, 12, 12, 15.5, 12, 19, 12],
    [13, 6, 14.5, 7.5, 16, 9, 17.5, 10.5, 19, 12],
    [13, 18, 14.5, 16.5, 16, 15, 17.5, 13.5, 19, 12],
  ],
}
