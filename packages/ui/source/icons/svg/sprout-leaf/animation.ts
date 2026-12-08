import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(14deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 14px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-14deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 21px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.9)', 'scaleY(1.06)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.6,
    },
  ],
}
