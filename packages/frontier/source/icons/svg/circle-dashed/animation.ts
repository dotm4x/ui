import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(45deg)', 'rotate(0deg)'] },
      duration: 0.8,
    },
    {
      parts: [0, 2, 4, 6],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.08)', 'scale(0.96)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.5,
    },
  ],
}
