import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(3)', 'scale(0.8)', 'scale(1)'] },
      duration: 0.4,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.15)', 'scale(0.95)', 'scale(1)'] },
      delay: 0.15,
      duration: 0.45,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.08)', 'scale(0.97)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.45,
    },
  ],
}
