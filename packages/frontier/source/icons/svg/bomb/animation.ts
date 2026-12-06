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
      origin: '16px 8px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(10deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.06)', 'scale(0.97)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
