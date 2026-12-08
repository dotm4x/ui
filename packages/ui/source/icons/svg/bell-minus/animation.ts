import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 3px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(10deg)',
          'rotate(-8deg)',
          'rotate(4deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-2.5px, 0px)',
          'translate(0.62px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 11px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.2)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
