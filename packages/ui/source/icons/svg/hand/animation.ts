import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '8px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-8deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '11px 11px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-4deg)', 'rotate(4deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '14px 11px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(4deg)', 'rotate(-4deg)', 'rotate(0deg)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
