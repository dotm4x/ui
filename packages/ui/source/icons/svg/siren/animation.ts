import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '12px 18px',
      keyframes: { transform: ['scale(1)', 'scale(1.05)', 'scale(0.97)', 'scale(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
