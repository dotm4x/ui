import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.4)', 'scale(0.85)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(30deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
