import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 20px',
      keyframes: { transform: ['scale(1)', 'scale(2)', 'scale(0.8)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
