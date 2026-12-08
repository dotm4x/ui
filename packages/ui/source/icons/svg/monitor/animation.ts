import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0.0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '12px 21px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.7)', 'scaleX(1.12)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 21px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.4)', 'scaleY(0.9)', 'scaleY(1)'] },
      delay: 0.1,
      duration: 0.45,
    },
  ],
}
