import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '10px 10.5px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.15)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '14px 10.5px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.15)', 'scaleY(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
