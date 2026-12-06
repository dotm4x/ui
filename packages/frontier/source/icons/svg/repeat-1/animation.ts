import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.5px, 0px)',
          'translate(-0.38px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.5px, 0px)',
          'translate(0.38px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
  ],
}
