import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The gear turns and the hub counts a notch.
  animation: [
    { parts: [0], keyframes: { transform: ['rotate(0deg)', 'rotate(180deg)'] } },
    {
      parts: [1],
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.2)', 'scale(1)'] },
      delay: 0.25,
      duration: 0.55,
    },
  ],
}
