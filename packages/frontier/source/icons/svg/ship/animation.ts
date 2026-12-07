import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 18px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.95)', 'scaleX(1.04)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [1, 2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1px)',
          'translate(0.0px, 0.25px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
