import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 2],
      origin: '8px 12.5px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(20deg)', 'rotate(-20deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '15px 11.5px',
      keyframes: { transform: ['scale(1)', 'scale(2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.4,
    },
    {
      parts: [4],
      origin: '18px 13.5px',
      keyframes: { transform: ['scale(1)', 'scale(2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.4,
      duration: 0.4,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.4,
    },
  ],
}
