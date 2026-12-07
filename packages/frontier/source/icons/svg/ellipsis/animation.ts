import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The dots bounce in turn.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -4px)',
          'translate(0px, 1px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0,
      duration: 0.6,
    },
    {
      parts: [1],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -4px)',
          'translate(0px, 1px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.14,
      duration: 0.6,
    },
    {
      parts: [2],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -4px)',
          'translate(0px, 1px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.28,
      duration: 0.6,
    },
  ],
}
