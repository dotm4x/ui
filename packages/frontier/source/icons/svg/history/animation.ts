import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(360deg)', 'rotate(0deg)'] },
      duration: 0.8,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-30deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
  ],
}
