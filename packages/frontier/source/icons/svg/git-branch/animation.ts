import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '6px 18px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      duration: 0.4,
    },
    {
      parts: [2],
      origin: '6px 15px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.6)', 'scaleY(1.05)', 'scaleY(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.25,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '18px 6px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.45,
      duration: 0.4,
    },
  ],
}
