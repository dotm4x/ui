import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The line contracts and snaps back.
  animation: [
    {
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.35)', 'scaleX(1.18)', 'scaleX(1)'] },
      duration: 0.65,
    },
  ],
  morph: [
    [5, 12, 8.5, 12, 12, 12, 15.5, 12, 19, 12],
    [5, 12, 8.5, 12, 12, 12, 15.5, 12, 19, 12],
    [12, 12, 12, 12, 12, 12, 12, 12, 12, 12],
  ],
}
