import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '6px 18px',
      keyframes: { transform: ['scale(1)', 'scale(1.2)', 'scale(0.9)', 'scale(1)'] },
      duration: 0.5,
    },
    {
      parts: [2],
      origin: '17px 16px',
      keyframes: { transform: ['scale(1)', 'scale(1.2)', 'scale(0.9)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.5px)',
          'translate(0.0px, 0.38px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
