import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '11px 10.5px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.1)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '13px 13.5px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
