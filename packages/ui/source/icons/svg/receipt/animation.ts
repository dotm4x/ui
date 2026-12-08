import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '9px 8px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.2)', 'scaleX(1.1)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '9px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.2)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1.5px)',
          'translate(0.0px, -0.38px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
  ],
}
