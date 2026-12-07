import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '8px 15px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(7deg)', 'rotate(-6deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '17px 15px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(7deg)', 'rotate(-6deg)', 'rotate(0deg)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [1, 3],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.6,
    },
  ],
}
