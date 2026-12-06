import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.8px, 0px)',
          'translate(0.45px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [5],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.8px, 0px)',
          'translate(-0.45px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '6px 6px',
      keyframes: { transform: ['scale(1)', 'scale(1.25)', 'scale(0.9)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '18px 18px',
      keyframes: { transform: ['scale(1)', 'scale(1.25)', 'scale(0.9)', 'scale(1)'] },
      delay: 0.45,
      duration: 0.55,
    },
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
