import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The speaker shakes and the cross punches in.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.5px, 0px)',
          'translate(1.5px, 0px)',
          'translate(-1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.55,
    },
    {
      parts: [1, 2],
      keyframes: { transform: ['scale(1)', 'scale(0.4)', 'scale(1.35)', 'scale(1)'] },
      origin: '18.5px 12px',
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
