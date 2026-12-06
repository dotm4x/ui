import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 2, 3, 4],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(90deg)', 'rotate(0deg)'] },
      duration: 0.8,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.05)', 'scale(0.97)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
