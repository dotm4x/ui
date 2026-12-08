import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.5,
    },
    {
      parts: [1, 2, 3],
      origin: '12px 16px',
      keyframes: { transform: ['scale(1)', 'scale(1.8)', 'scale(0.7)', 'scale(1)'] },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
