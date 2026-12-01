import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The pointer clicks.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px) scale(1)',
          'translate(-1px, -1px) scale(0.8)',
          'translate(0px, 0px) scale(1.08)',
          'translate(0px, 0px) scale(1)',
        ],
      },
      origin: '5px 3px',
      duration: 0.6,
    },
  ],
}
