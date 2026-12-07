import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The front flap opens wider.
  animation: [
    {
      parts: [1],
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.72)', 'scaleY(1.08)', 'scaleY(1)'] },
      origin: '12px 18px',
      duration: 0.75,
    },
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -1.5px)', 'translate(0px, 0px)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
