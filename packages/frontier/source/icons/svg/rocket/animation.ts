import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 4],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -3px)',
          'translate(0.0px, 0.75px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 18px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(1.8)', 'scaleY(0.6)', 'scaleY(1.4)', 'scaleY(1)'],
      },
      duration: 0.7,
    },
  ],
}
