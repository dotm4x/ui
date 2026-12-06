import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.8px)',
          'translate(0.0px, 0.45px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.45,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1.8px)',
          'translate(0.0px, -0.45px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.45,
    },
    {
      parts: [3],
      origin: '12px 9px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
