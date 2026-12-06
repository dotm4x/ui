import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 18px',
      keyframes: { transform: ['scale(1)', 'scale(1.15)', 'scale(0.95)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 18px',
      keyframes: { transform: ['scale(1)', 'scale(1.1)', 'scale(0.96)', 'scale(1)'] },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 18px',
      keyframes: { transform: ['scale(1)', 'scale(1.06)', 'scale(0.97)', 'scale(1)'] },
      delay: 0.24,
      duration: 0.6,
    },
  ],
}
