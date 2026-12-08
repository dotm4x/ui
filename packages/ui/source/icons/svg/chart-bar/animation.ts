import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '8px 7px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.08)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '8px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.2)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '8px 17px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.04)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
