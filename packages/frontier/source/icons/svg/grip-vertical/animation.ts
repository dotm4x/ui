import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The two columns slide past each other, as when dragging.
  animation: [
    {
      parts: [0, 1, 2],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0px, 1px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
    {
      parts: [3, 4, 5],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 2px)',
          'translate(0px, -1px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
  ],
}
