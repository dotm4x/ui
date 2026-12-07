import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 18px',
      keyframes: { transform: ['scale(1)', 'scale(2.4)', 'scale(0.8)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
