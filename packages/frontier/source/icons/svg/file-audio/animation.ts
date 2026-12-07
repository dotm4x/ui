import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The page lifts and the note sways to the beat.
  animation: [
    {
      parts: [0, 1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      keyframes: { transform: ['scale(1)', 'scale(1.25)', 'scale(1)'] },
      origin: '19px 3px',
      delay: 0.15,
      duration: 0.5,
    },
    {
      parts: [2],
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-14deg)',
          'rotate(12deg)',
          'rotate(-6deg)',
          'rotate(0deg)',
        ],
      },
      origin: '13px 15px',
      delay: 0.2,
      duration: 0.8,
    },
  ],
}
