import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 10px',
      keyframes: { transform: ['scale(1)', 'scale(0.5)', 'scale(1.25)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 17px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-8deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
