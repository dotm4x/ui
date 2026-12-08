import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 20px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 20px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
  ],
}
