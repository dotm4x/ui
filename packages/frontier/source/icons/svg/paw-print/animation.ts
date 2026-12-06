import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [4],
      origin: '12.5px 16px',
      keyframes: { transform: ['scale(1)', 'scale(0.85)', 'scale(1.1)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '6px 10px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.35,
    },
    {
      parts: [1],
      origin: '10px 5.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.35,
    },
    {
      parts: [2],
      origin: '15px 5.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.4,
      duration: 0.35,
    },
    {
      parts: [3],
      origin: '19px 10px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.5,
      duration: 0.35,
    },
  ],
}
