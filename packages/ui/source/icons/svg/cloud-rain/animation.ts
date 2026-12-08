import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-0.8px, 2.2px)',
          'translate(0.2px, -0.55px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.4,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-0.8px, 2.2px)',
          'translate(0.2px, -0.55px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.2,
      duration: 0.4,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-0.8px, 2.2px)',
          'translate(0.2px, -0.55px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.4,
      duration: 0.4,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.5,
    },
  ],
}
