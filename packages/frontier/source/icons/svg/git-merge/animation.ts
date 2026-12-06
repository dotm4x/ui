import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '18px 15px',
      keyframes: { transform: ['scale(1)', 'scale(1.35)', 'scale(0.85)', 'scale(1)'] },
      delay: 0.4,
      duration: 0.5,
    },
    {
      parts: [4],
      origin: '6px 8px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.8)', 'scaleX(1.05)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '6px 5px',
      keyframes: { transform: ['scale(1)', 'scale(1.25)', 'scale(0.9)', 'scale(1)'] },
      duration: 0.4,
    },
    {
      parts: [1, 3],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
