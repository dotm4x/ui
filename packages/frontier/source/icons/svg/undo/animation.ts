import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The arrow pulls back and its tail follows.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-3.5px, 0px)',
          'translate(1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.65,
    },
    {
      parts: [1],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-2px, 0px)',
          'translate(0.5px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.12,
      duration: 0.65,
    },
  ],
}
