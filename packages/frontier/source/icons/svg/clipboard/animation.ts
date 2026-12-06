import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2.5px)',
          'translate(0.0px, 0.62px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '12px 21px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.94)', 'scaleY(1.03)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
