import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(3px, 0px)',
          'translate(-0.75px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.2px, 0px)',
          'translate(-0.3px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.5,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.7)', 'scaleY(1.1)', 'scaleY(1)'] },
      duration: 0.4,
    },
  ],
}
