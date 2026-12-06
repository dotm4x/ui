import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1px)',
          'translate(0.0px, 0.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.8)', 'scaleX(1.05)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1px)',
          'translate(0.0px, -0.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.4,
    },
  ],
}
