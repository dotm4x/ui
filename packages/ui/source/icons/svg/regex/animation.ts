import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '16px 8px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(60deg)', 'rotate(0deg)'] },
      duration: 0.8,
    },
    {
      parts: [1],
      origin: '6.5px 17.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
