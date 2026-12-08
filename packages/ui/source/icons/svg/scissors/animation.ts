import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 2],
      origin: '11px 12px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(14deg)',
          'rotate(-4deg)',
          'rotate(12deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1, 3],
      origin: '11px 12px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-14deg)',
          'rotate(4deg)',
          'rotate(-12deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.6,
    },
  ],
}
