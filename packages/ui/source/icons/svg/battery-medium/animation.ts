import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '6px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.8)', 'scaleY(1)'] },
      duration: 0.4,
    },
    {
      parts: [3],
      origin: '10.5px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.8)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.4,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.1,
      duration: 0.4,
    },
  ],
}
