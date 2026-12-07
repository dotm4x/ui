import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 22px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      duration: 0.7,
    },
    {
      parts: [1],
      origin: '12px 22px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      duration: 0.7,
    },
  ],
}
