import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 2, 3, 4],
      origin: '3px 9.2px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(9deg)', 'rotate(-4deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
  ],
}
