import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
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
    {
      parts: [1],
      origin: '14px 10px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.5,
    },
    {
      parts: [2],
      origin: '14px 10px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.4,
      duration: 0.5,
    },
  ],
}
