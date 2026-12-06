import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 2px)',
          'translate(0.0px, -0.5px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 16px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.9)', 'scaleY(1.06)', 'scaleY(1)'] },
      delay: 0.25,
      duration: 0.6,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.3,
    },
  ],
}
