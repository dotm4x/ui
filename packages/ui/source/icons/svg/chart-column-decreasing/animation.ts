import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '8px 17px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.1)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '13px 17px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '18px 17px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
