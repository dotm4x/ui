import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 13px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-35deg)', 'rotate(10deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 2.5px)',
          'translate(0.0px, -0.62px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.2,
      duration: 0.45,
    },
  ],
}
