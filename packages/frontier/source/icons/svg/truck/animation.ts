import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The truck drives off and brakes.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(3px, 0px)',
          'translate(-1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.8,
    },
    {
      parts: [0, 1, 2],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1px)',
          'translate(0px, 0.4px)',
          'translate(0px, -0.5px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.65,
    },
  ],
}
