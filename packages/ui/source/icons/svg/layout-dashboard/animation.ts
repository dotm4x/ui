import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '6.5px 7.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      duration: 0.45,
    },
    {
      parts: [1],
      origin: '17.5px 5.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.12,
      duration: 0.45,
    },
    {
      parts: [2],
      origin: '17.5px 16.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.24,
      duration: 0.45,
    },
    {
      parts: [3],
      origin: '6.5px 18.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.36,
      duration: 0.45,
    },
  ],
}
