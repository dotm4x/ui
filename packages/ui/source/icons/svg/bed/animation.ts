import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1.2px)',
          'translate(0.0px, -0.3px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [3],
      origin: '12px 17px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.92)', 'scaleY(1.04)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.5,
    },
    {
      parts: [0, 1, 2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.35,
      duration: 0.4,
    },
  ],
}
