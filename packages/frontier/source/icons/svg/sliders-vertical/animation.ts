import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -5px)',
          'translate(0.0px, 1.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 5px)',
          'translate(0.0px, -1.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
    {
      parts: [5],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -4px)',
          'translate(0.0px, 1.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
  ],
}
