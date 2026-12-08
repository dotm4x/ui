import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 14.5px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] },
      duration: 0.8,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.15)', 'scale(0.95)', 'scale(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [0, 2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
