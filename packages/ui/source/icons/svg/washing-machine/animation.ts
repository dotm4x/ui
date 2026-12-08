import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 14px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] },
      duration: 0.9,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.2,
      duration: 0.4,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.6px, 0px)',
          'translate(1.6px, 0px)',
          'translate(-1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.3,
      duration: 0.5,
    },
  ],
}
