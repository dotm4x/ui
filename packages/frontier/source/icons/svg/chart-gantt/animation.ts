import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '8px 7px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.2)', 'scaleX(1.1)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '11px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.2)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '9px 17px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.2)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.4,
      duration: 0.6,
    },
  ],
}
