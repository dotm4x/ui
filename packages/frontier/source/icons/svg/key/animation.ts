import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '8px 15px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(20deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [1, 2],
      origin: '8px 15px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(5deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
