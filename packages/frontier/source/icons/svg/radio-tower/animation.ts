import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 9px',
      keyframes: { transform: ['scale(1)', 'scale(1.6)', 'scale(0.85)', 'scale(1)'] },
      duration: 0.4,
    },
    {
      parts: [2],
      origin: '12px 9px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.5,
    },
    {
      parts: [3],
      origin: '12px 9px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.4,
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.3,
    },
  ],
}
