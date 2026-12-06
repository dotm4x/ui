import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 5.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      duration: 0.4,
    },
    {
      parts: [3],
      origin: '12px 8px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.7)', 'scaleY(1.08)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.4,
    },
    {
      parts: [1],
      origin: '5px 18.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.45,
      duration: 0.4,
    },
    {
      parts: [2],
      origin: '19px 18.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.55,
      duration: 0.4,
    },
  ],
}
