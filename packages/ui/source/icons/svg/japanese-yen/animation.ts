import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.8)', 'scaleY(1.1)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 13px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.12)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 17px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.12)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
