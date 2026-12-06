import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [6],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [0, 1, 2, 3, 4, 5],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.6px, 0px)',
          'translate(1.6px, 0px)',
          'translate(-1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
  ],
}
