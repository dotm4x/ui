import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The chevron taps to the left.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-3.5px, 0px)',
          'translate(1.16667px, 0px)',
          'translate(-1.75px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.8,
    },
  ],
  morph: [
    [15, 6, 13.5, 7.5, 12, 9, 10.5, 10.5, 9, 12],
    [15, 18, 13.5, 16.5, 12, 15, 10.5, 13.5, 9, 12],
    [9, 12, 9, 12, 9, 12, 9, 12, 9, 12],
  ],
}
