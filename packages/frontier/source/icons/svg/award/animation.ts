import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 9px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(14deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 14px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.8)', 'scaleY(1.12)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
