import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1px, 1px)',
          'translate(-0.25px, -0.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1px, 1px)',
          'translate(0.25px, -0.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1px, -1px)',
          'translate(0.25px, 0.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1px, -1px)',
          'translate(-0.25px, 0.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [5],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.8)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
