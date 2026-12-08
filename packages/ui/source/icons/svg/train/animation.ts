import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      duration: 0.6,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.5px)',
          'translate(0.0px, 0.38px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [4, 5],
      origin: '12px 21px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.3)', 'scaleY(0.9)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
