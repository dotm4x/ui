import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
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
      parts: [1],
      origin: '6px 14px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.12)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '6px 20px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.85)', 'scaleX(1.05)', 'scaleX(1)'] },
      delay: 0.25,
      duration: 0.6,
    },
  ],
}
