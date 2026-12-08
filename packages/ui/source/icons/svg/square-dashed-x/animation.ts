import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.5,
    },
    {
      parts: [12, 13],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(-90deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
