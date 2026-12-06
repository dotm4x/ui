import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 7px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-14deg)', 'rotate(4deg)', 'rotate(0deg)'] },
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '12px 9px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.85)', 'scaleY(1.08)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.25,
      duration: 0.4,
    },
  ],
}
