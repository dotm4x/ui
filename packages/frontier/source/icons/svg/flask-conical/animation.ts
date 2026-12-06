import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 15px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(10deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [0],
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
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
