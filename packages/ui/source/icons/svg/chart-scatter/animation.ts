import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '9px 15px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      duration: 0.45,
    },
    {
      parts: [2],
      origin: '12px 10px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.18,
      duration: 0.45,
    },
    {
      parts: [3],
      origin: '15px 13px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.36,
      duration: 0.45,
    },
    {
      parts: [4],
      origin: '18px 7px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.54,
      duration: 0.45,
    },
  ],
}
