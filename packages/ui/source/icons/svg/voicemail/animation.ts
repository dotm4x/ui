import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '6px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.2)', 'scale(0.9)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '18px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.2)', 'scale(0.9)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
