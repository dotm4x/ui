import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.94)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '9.1px 14.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.82)', 'scale(1.12)', 'scale(1)'] },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '14.9px 14.5px',
      keyframes: { transform: ['scale(1)', 'scale(0.82)', 'scale(1.12)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
