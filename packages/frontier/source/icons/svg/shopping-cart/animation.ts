import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The cart rolls forward on its wheels.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(3px, 0px)',
          'translate(-1.5px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.75,
    },
    {
      parts: [0],
      keyframes: { transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(5deg)', 'rotate(0deg)'] },
      origin: '12px 15px',
      delay: 0.1,
      duration: 0.65,
    },
  ],
}
