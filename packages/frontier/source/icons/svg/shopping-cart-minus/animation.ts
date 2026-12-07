import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.5px, 0px)',
          'translate(0.38px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '9px 20px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '17px 20px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '13px 10.5px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.2)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
