import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 3px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(12deg)',
          'rotate(-9deg)',
          'rotate(5deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.9,
    },
    {
      parts: [1],
      origin: '12px 3px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(12deg)',
          'rotate(-9deg)',
          'rotate(5deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.9,
    },
  ],
}
