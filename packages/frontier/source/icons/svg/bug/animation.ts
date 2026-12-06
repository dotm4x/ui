import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.85)', 'scaleX(1.08)', 'scaleX(1)'] },
      duration: 0.4,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.85)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.4,
    },
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.85)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
    {
      parts: [0, 1, 5],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.6px, 0px)',
          'translate(1.6px, 0px)',
          'translate(-1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
