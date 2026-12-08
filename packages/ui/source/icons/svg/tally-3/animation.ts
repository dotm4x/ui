import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '6px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      duration: 0.45,
    },
    {
      parts: [1],
      origin: '12px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      delay: 0.15,
      duration: 0.45,
    },
    {
      parts: [2],
      origin: '18px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      delay: 0.3,
      duration: 0.45,
    },
  ],
}
