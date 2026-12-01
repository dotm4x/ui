import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The layers spread apart and stack again.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.75,
    },
    {
      parts: [2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, 2.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.75,
    },
    {
      parts: [1],
      keyframes: { transform: ['scale(1)', 'scale(0.94)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.45,
    },
  ],
}
