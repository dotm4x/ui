import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '9px 18px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.2)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 18px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.2)', 'scaleY(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '15px 18px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.2)', 'scaleY(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.4,
      duration: 0.4,
    },
  ],
}
