import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 14px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] },
      duration: 0.8,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1.5px)',
          'translate(0.0px, -0.38px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.35,
    },
    {
      parts: [0],
      origin: '12px 14px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
