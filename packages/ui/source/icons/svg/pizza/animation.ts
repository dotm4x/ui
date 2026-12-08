import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '10px 11.5px',
      keyframes: { transform: ['scale(1)', 'scale(2)', 'scale(0.8)', 'scale(1)'] },
      duration: 0.5,
    },
    {
      parts: [3],
      origin: '13.5px 14px',
      keyframes: { transform: ['scale(1)', 'scale(2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.5,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(6deg)', 'rotate(-6deg)', 'rotate(0deg)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
