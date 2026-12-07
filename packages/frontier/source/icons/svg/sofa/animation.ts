import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 11px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.85)', 'scaleY(1.08)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 18px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.2)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
