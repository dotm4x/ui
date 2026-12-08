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
      parts: [4],
      origin: '8px 9px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [5],
      origin: '8px 12.5px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [6],
      origin: '8px 16px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.45,
      duration: 0.55,
    },
  ],
}
