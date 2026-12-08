import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.8)', 'scale(0.8)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1.5px)',
          'translate(0.0px, -0.38px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.5px)',
          'translate(0.0px, 0.38px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.5px, 0px)',
          'translate(-0.38px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [5],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.5px, 0px)',
          'translate(0.38px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.4,
      duration: 0.4,
    },
  ],
}
