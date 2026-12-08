import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '11px 11px',
      keyframes: { transform: ['scale(1)', 'scale(1.12)', 'scale(0.96)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [2, 3],
      origin: '11px 11px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
