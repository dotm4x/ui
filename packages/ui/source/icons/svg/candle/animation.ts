import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 6px',
      keyframes: { transform: ['scale(1)', 'scale(1.3)', 'scale(0.85)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 10px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.8)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
