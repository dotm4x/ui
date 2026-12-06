import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0.0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 17px',
      keyframes: { transform: ['scale(1)', 'scale(0.8)', 'scale(1.1)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 21px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
