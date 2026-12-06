import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1.2px)',
          'translate(0.0px, -0.3px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.35,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1.2px)',
          'translate(0.0px, -0.3px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.25,
      duration: 0.35,
    },
    {
      parts: [1],
      origin: '15px 7px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.2)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.5,
      duration: 0.45,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.3,
    },
  ],
}
