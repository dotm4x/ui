import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(40deg)', 'rotate(-6deg)', 'rotate(0deg)'] },
      duration: 0.8,
    },
    {
      parts: [2],
      origin: '18px 15px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.2)', 'scaleY(0.9)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
