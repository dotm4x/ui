import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '17px 9.5px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(14deg)', 'rotate(-6deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [0, 2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.8px)',
          'translate(0.0px, 0.45px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 22px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.6)', 'scaleY(0.85)', 'scaleY(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
