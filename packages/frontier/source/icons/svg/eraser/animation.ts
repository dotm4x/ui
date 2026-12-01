import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The eraser rubs back and forth.
  animation: [
    {
      parts: [0, 1],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-2px, 1px)',
          'translate(2px, -1px)',
          'translate(-1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.8,
    },
  ],
}
