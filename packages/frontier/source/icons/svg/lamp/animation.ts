import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '16px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.7)', 'scaleY(0.8)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [1, 2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.3,
    },
  ],
}
