import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 8px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.6)', 'scaleY(0.9)', 'scaleY(1)'] },
      duration: 0.5,
    },
    {
      parts: [0, 2],
      origin: '12px 8px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
