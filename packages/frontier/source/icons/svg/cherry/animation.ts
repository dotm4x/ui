import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '7px 17px',
      keyframes: { transform: ['scale(1)', 'scale(1.15)', 'scale(0.95)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '17px 17px',
      keyframes: { transform: ['scale(1)', 'scale(1.15)', 'scale(0.95)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [2, 3, 4],
      origin: '15px 4px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-6deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
