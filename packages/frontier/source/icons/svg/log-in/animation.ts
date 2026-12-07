import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(3px, 0px)',
          'translate(-0.75px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '20px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(1.12)', 'scaleX(0.96)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.45,
    },
  ],
}
