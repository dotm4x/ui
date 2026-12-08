import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 3],
      origin: '14px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.75)', 'scaleX(1.05)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [0, 2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
