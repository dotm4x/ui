import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 4px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(14deg)', 'rotate(-12deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(2px, 0px)',
          'translate(-0.5px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1px, -0.5px)',
          'translate(0.25px, 0.12px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1px, -0.5px)',
          'translate(-0.25px, 0.12px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
