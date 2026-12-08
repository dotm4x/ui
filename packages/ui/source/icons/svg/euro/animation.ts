import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(14deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '4px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.12)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
