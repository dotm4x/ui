import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '6px 19px',
      keyframes: { transform: ['scale(1)', 'scale(1.3)', 'scale(0.9)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '18px 5px',
      keyframes: { transform: ['scale(1)', 'scale(1.3)', 'scale(0.9)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1px, 0px)',
          'translate(-0.25px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
