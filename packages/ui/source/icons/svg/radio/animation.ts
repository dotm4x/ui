import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '3px 9px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-8deg)', 'rotate(4deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '15px 15px',
      keyframes: { transform: ['scale(1)', 'scale(1.2)', 'scale(0.9)', 'scale(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '6px 15px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.25,
      duration: 0.6,
    },
  ],
}
