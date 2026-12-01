import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The line sweeps across the letter.
  animation: [
    {
      parts: [2],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.35)', 'scaleX(1)'] },
      duration: 0.65,
    },
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -1.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.55,
      delay: 0.2,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, 1.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.55,
      delay: 0.2,
    },
  ],
}
