import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The paints dab on one after the other.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      duration: 0.7,
    },
    {
      parts: [3],
      keyframes: { transform: ['scale(1)', 'scale(0)', 'scale(2.2)', 'scale(1)'] },
      origin: '6.5px 12.5px',
      delay: 0,
      duration: 0.45,
    },
    {
      parts: [4],
      keyframes: { transform: ['scale(1)', 'scale(0)', 'scale(2.2)', 'scale(1)'] },
      origin: '8.5px 7.5px',
      delay: 0.12,
      duration: 0.45,
    },
    {
      parts: [1],
      keyframes: { transform: ['scale(1)', 'scale(0)', 'scale(2.2)', 'scale(1)'] },
      origin: '13.5px 6.5px',
      delay: 0.24,
      duration: 0.45,
    },
    {
      parts: [2],
      keyframes: { transform: ['scale(1)', 'scale(0)', 'scale(2.2)', 'scale(1)'] },
      origin: '17.5px 10.5px',
      delay: 0.36,
      duration: 0.45,
    },
  ],
}
