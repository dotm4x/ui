import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 3px)',
          'translate(0.0px, -0.75px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0.0px, 1.2000000000000002px)',
          'translate(-0.0px, -0.3px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.5,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.7)', 'scaleX(1.1)', 'scaleX(1)'] },
      duration: 0.4,
    },
  ],
}
