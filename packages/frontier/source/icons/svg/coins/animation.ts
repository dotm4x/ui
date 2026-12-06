import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.5px, 1.5px)',
          'translate(-0.38px, -0.38px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1px, -1px)',
          'translate(0.25px, 0.25px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '9px 9px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.2)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
