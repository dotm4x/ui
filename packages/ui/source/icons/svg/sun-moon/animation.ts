import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)', 'rotate(0deg)'] },
      duration: 1,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-14deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
