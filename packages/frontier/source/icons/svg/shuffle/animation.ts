import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(2.5px, 0px)',
          'translate(-0.62px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(2.5px, 0px)',
          'translate(-0.62px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.9)', 'scaleY(1.04)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.9)', 'scaleY(1.04)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
