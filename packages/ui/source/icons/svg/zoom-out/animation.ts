import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '11px 11px',
      keyframes: { transform: ['scale(1)', 'scale(0.9)', 'scale(1.04)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '11px 11px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.2)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
