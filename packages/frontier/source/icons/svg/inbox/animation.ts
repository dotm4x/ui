import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // Something drops into the tray.
  animation: [
    {
      parts: [1],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 2.5px)',
          'translate(0px, -1px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [0],
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.92)', 'scaleY(1)'] },
      origin: '12px 19px',
      delay: 0.2,
      duration: 0.45,
    },
  ],
}
