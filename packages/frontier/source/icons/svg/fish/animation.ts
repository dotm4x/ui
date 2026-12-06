import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '7px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.15)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [0, 2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.8px, 0px)',
          'translate(-0.45px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
