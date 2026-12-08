import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 3, 4],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.5,
    },
    {
      parts: [5],
      origin: '12px 13px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.2)', 'scaleX(1)'] },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
