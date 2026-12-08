import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '9px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1.2)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '16px 13px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1.2)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '9px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.6)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '16px 13px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.6)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
