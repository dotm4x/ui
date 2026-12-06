import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '6px 8px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.3)', 'scaleY(1)'] },
      duration: 0.4,
    },
    {
      parts: [2],
      origin: '10px 8px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.3)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.4,
    },
    {
      parts: [3],
      origin: '14px 8px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.3)', 'scaleY(1)'] },
      delay: 0.4,
      duration: 0.4,
    },
    {
      parts: [4],
      origin: '18px 8px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.3)', 'scaleY(1)'] },
      delay: 0.6,
      duration: 0.4,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.4,
    },
  ],
}
