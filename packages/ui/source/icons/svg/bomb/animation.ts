import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      duration: 0.5,
    },
    {
      parts: [1, 2],
      origin: '15.8px 9.2px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(10deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      delay: 0.1,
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
