import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The brackets part and the slash leans.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(-2.5px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.7,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2.5px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.7,
    },
    {
      parts: [2],
      keyframes: { transform: ['rotate(0deg)', 'rotate(14deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
