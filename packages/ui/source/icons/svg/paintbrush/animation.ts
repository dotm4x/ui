import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 2],
      origin: '12px 15px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(1.12)', 'scaleX(0.95)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 15px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(10deg)', 'rotate(-10deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
  ],
}
