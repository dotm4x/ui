import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(2.5px, -2.5px)',
          'translate(-0.62px, 0.62px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '3px 17px',
      keyframes: { transform: ['scale(1)', 'scale(0.92)', 'scale(1.04)', 'scale(1)'] },
      duration: 0.6,
    },
  ],
}
