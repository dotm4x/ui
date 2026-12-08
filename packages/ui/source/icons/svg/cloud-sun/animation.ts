import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '17px 8px',
      keyframes: { transform: ['scale(1)', 'scale(1.25)', 'scale(0.9)', 'scale(1)'] },
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.2, 1] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1px, 0px)',
          'translate(0.25px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.3,
      duration: 0.5,
    },
  ],
}
