import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '8.5px 11px',
      keyframes: { transform: ['scale(1)', 'scale(1.3)', 'scale(0.9)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '6.5px 17px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] },
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '17.5px 17px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] },
      duration: 0.6,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1px)',
          'translate(0.0px, 0.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
  ],
}
