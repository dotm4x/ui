import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '15px 4px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(14deg)', 'rotate(-6deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 13px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-6deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [1, 2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.25,
      duration: 0.4,
    },
  ],
}
