import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '7.5px 7.5px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(9deg)',
          'rotate(-6deg)',
          'rotate(3deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '7.5px 7.5px',
      keyframes: { transform: ['scale(1)', 'scale(1.8)', 'scale(0.7)', 'scale(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
