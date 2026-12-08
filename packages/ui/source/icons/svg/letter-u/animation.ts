import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.15)', 'scale(0.95)', 'scale(1)'] },
      duration: 0.6,
    },
  ],
}
