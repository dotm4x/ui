import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 21px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.6)', 'scaleY(1.1)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 21px',
      keyframes: { transform: ['scale(1)', 'scale(1.05)', 'scale(0.97)', 'scale(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
