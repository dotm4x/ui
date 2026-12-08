import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 3],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.94)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.7,
    },
    {
      parts: [4, 5, 6, 7],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.94)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.7,
    },
  ],
}
