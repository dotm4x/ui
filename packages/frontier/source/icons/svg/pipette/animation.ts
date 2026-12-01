import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The pipette dips and lets a drop out.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-2px, 2px)',
          'translate(0.5px, -0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.65,
    },
    {
      parts: [2],
      keyframes: { transform: ['scale(1)', 'scale(0)', 'scale(2.5)', 'scale(1)'] },
      origin: '2px 22px',
      delay: 0.45,
      duration: 0.55,
    },
  ],
}
