import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '5px 9px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.75)', 'scaleX(1.08)', 'scaleX(0.92)', 'scaleX(1)'],
      },
      duration: 0.8,
    },
    {
      parts: [0],
      origin: '5px 21px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-4deg)', 'rotate(3deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
  ],
}
