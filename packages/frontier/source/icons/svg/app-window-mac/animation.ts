import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '2px 9px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.7)', 'scaleX(1.05)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
