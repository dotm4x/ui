import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '4px 20px',
      keyframes: {
        transform: [
          'translate(0px, 0px) rotate(0deg)',
          'translate(-1.5px, 0px) rotate(-9deg)',
          'translate(1.5px, 0px) rotate(5deg)',
          'translate(-1px, 0px) rotate(-3deg)',
          'translate(0px, 0px) rotate(0deg)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '16px 8px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
