import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 9px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(45deg)', 'rotate(0deg)'] },
      duration: 0.7,
    },
    {
      parts: [0],
      origin: '12px 9px',
      keyframes: { transform: ['scale(1)', 'scale(1.3)', 'scale(0.9)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 19px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-15deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.6,
    },
  ],
}
