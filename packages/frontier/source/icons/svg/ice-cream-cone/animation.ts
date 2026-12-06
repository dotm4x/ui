import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.5px)',
          'translate(0.0px, 0.38px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 22px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.95)', 'scaleY(1.04)', 'scaleY(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
