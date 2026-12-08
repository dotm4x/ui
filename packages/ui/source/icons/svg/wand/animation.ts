import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '4px 20px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-12deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '18px 5px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '20px 14.500px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.45,
      duration: 0.55,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.5,
      duration: 0.5,
    },
  ],
}
