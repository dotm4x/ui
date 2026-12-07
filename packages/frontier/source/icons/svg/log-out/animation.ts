import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The arrow walks out through the door.
  animation: [
    {
      parts: [1, 2],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(3px, 0px)',
          'translate(-1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.75,
    },
    {
      parts: [0],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.75)', 'scaleX(1)'] },
      origin: '4px 12px',
      delay: 0.1,
      duration: 0.65,
    },
  ],
}
