import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '13px 4px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(8deg)', 'rotate(-5deg)', 'rotate(0deg)'] },
      duration: 0.8,
    },
    {
      parts: [2, 3, 4],
      origin: '13px 4px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(8deg)', 'rotate(-5deg)', 'rotate(0deg)'] },
      duration: 0.8,
    },
  ],
}
