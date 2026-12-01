import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The flap opens and the envelope stirs.
  animation: [
    {
      parts: [1],
      keyframes: { transform: ['scaleY(1)', 'scaleY(-0.5)', 'scaleY(1)'] },
      origin: '12px 8px',
      duration: 0.8,
    },
    {
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -1.5px)', 'translate(0px, 0px)'],
      },
      delay: 0.2,
      duration: 0.5,
    },
  ],
}
