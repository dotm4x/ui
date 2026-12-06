import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-30deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      duration: 0.7,
    },
    {
      parts: [2, 3, 4],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-30deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      duration: 0.7,
    },
  ],
}
