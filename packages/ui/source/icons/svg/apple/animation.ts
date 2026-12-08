import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 8px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(18deg)', 'rotate(-10deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.06)', 'scale(0.97)', 'scale(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
