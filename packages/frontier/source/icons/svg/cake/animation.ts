import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [4],
      origin: '12px 3.5px',
      keyframes: { transform: ['scale(1)', 'scale(1.8)', 'scale(0.8)', 'scale(1.5)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 11px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.6)', 'scaleY(1.1)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [0, 1, 2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
