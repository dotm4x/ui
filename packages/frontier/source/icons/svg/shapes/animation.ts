import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // Each shape plays on its own.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -3px)',
          'translate(0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.65,
    },
    {
      parts: [1],
      keyframes: { transform: ['scale(1)', 'scale(0.65)', 'scale(1.15)', 'scale(1)'] },
      origin: '7px 17px',
      delay: 0.15,
      duration: 0.65,
    },
    {
      parts: [2],
      keyframes: { transform: ['rotate(0deg)', 'rotate(90deg)'] },
      origin: '17.5px 17.5px',
      delay: 0.3,
      duration: 0.65,
    },
  ],
}
