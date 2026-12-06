import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(60deg)', 'rotate(0deg)'] },
      duration: 0.7,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(60deg)', 'rotate(0deg)'] },
      delay: 0.08,
      duration: 0.7,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(60deg)', 'rotate(0deg)'] },
      delay: 0.16,
      duration: 0.7,
    },
  ],
}
