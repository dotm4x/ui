import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 2],
      origin: '18px 5.5px',
      keyframes: { transform: ['rotate(-90deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-12deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
