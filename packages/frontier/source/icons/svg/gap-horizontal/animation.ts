import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2, 3, 4],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.2)', 'scaleX(1)'] },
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
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1px, 0px)',
          'translate(-0.25px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
