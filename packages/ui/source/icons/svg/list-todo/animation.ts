import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '6px 17px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '5.5px 6.5px',
      keyframes: { transform: ['scale(1)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 6.5px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.06)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 17px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.06)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
