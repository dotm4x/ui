import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      duration: 0.4,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.2,
      duration: 0.4,
    },
    {
      parts: [4],
      origin: '17px 10px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.5,
    },
    {
      parts: [3],
      origin: '17px 14px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.1)', 'scaleY(1)'] },
      duration: 0.6,
    },
  ],
}
