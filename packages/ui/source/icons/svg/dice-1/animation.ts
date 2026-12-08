import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      duration: 0.4,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(14deg)', 'rotate(-10deg)', 'rotate(0deg)'] },
      duration: 0.5,
    },
  ],
}
