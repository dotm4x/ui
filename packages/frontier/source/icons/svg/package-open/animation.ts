import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '4px 10px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-9deg)', 'rotate(3deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '20px 10px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(9deg)', 'rotate(-3deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [0, 1, 2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
