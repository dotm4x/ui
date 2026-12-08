import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '8px 21px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(4deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '19px 21px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(10deg)', 'rotate(-4deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
