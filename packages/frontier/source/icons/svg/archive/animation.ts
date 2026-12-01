import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The lid lifts and the label slides in.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2.5px)',
          'translate(0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, 1.5px)', 'translate(0px, 0px)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [2],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.3)', 'scaleX(1)'] },
      delay: 0.35,
      duration: 0.6,
    },
  ],
}
