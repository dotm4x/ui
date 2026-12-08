import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 2px)',
          'translate(0.0px, -0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 2px)',
          'translate(0.0px, -0.5px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '12px 21px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
