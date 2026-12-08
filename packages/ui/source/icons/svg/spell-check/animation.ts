import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '17px 18px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.25,
      duration: 0.6,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.2px)',
          'translate(0.0px, 0.3px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
