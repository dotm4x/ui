import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // It is drawn from its short arm to the long one, swelling a little on the way.
  animation: [
    {
      keyframes: {
        pathLength: [0, 1],
        opacity: [0, 1],
        transform: ['scale(1)', 'scale(1.1)', 'scale(1)'],
      },
      duration: 0.75,
    },
  ],
  morph: [
    [4, 12, 5.25, 13.25, 6.5, 14.5, 7.75, 15.75, 9, 17],
    [9, 17, 11.75, 14.25, 14.5, 11.5, 17.25, 8.75, 20, 6],
    [9, 17, 9, 17, 9, 17, 9, 17, 9, 17],
  ],
}
