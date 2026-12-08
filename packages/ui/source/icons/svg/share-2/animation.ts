import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '6px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      duration: 0.4,
    },
    {
      parts: [3, 4],
      origin: '6px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.8)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.1,
      duration: 0.4,
    },
    {
      parts: [0],
      origin: '18px 5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
    {
      parts: [2],
      origin: '18px 19px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.4,
      duration: 0.4,
    },
  ],
}
