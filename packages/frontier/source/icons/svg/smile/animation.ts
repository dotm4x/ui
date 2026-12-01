import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The face winks and grins wider.
  animation: [
    {
      parts: [3],
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.1)', 'scaleY(1)'] },
      origin: '15px 9px',
      duration: 0.4,
    },
    {
      parts: [1],
      keyframes: { transform: ['scale(1)', 'scale(1.2)', 'scale(1)'] },
      origin: '12px 15px',
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [0],
      keyframes: { transform: ['rotate(0deg)', 'rotate(-8deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      duration: 0.7,
    },
  ],
}
