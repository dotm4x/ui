import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 2px)',
          'translate(0.0px, -0.5px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [0, 1],
      origin: '8.5px 11px',
      keyframes: { transform: ['scale(1)', 'scale(0.9)', 'scale(1.05)', 'scale(1)'] },
      duration: 0.6,
    },
  ],
}
