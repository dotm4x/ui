import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The head leads the way round the corner.
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(2.5px, 0px)',
          'translate(-0.62px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.55,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0.875px, 0px)',
          'translate(-0.22px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.55,
    },
  ],
}
