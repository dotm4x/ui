import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '10px 9px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(90deg)', 'rotate(0deg)'] },
      duration: 0.8,
    },
    {
      parts: [0, 1],
      origin: '20px 21px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(8deg)', 'rotate(-6deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
