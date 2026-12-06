import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '12px 8px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(8deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [0, 1],
      origin: '12px 21px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(5deg)', 'rotate(-4deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.6,
    },
  ],
}
