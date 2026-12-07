import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2.5px)',
          'translate(0.0px, 0.62px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.5)', 'scaleY(0.9)', 'scaleY(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '12px 20px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.8)', 'scaleX(1.15)', 'scaleX(1)'] },
      delay: 0.4,
      duration: 0.4,
    },
  ],
}
