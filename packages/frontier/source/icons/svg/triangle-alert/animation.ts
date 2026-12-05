import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The sign shakes and the mark jumps.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-2px, 0px)',
          'translate(2px, 0px)',
          'translate(-1.5px, 0px)',
          'translate(1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.65,
    },
    {
      parts: [1, 2],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.4,
      duration: 0.5,
    },
  ],
}
