import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '6px 7px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      duration: 0.45,
    },
    {
      parts: [2],
      origin: '13px 7px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '6px 17px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.25,
      duration: 0.45,
    },
    {
      parts: [3],
      origin: '13px 17px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.35,
      duration: 0.6,
    },
  ],
}
