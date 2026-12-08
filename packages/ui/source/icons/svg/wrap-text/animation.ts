import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-2.5px, 0px)',
          'translate(0.62px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1px, 0px)',
          'translate(0.25px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '3px 6px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.8)', 'scaleX(1.04)', 'scaleX(1)'] },
      duration: 0.6,
    },
  ],
}
