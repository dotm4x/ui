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
      parts: [3],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.3,
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '12px 21px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.7)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.4,
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.4,
    },
  ],
}
