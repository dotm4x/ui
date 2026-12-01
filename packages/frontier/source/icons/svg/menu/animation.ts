import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The lines slide out in turn.
  animation: [0, 1, 2].map((line) => ({
    parts: [line],
    keyframes: {
      transform: ['translateX(0px)', 'translateX(4px)', 'translateX(-2px)', 'translateX(0px)'],
    },
    delay: line * 0.12,
    duration: 0.6,
  })),
  morph: [
    [4, 6, 8, 6, 12, 6, 16, 6, 20, 6],
    [4, 18, 8, 18, 12, 18, 16, 18, 20, 18],
    [4, 12, 8, 12, 12, 12, 16, 12, 20, 12],
  ],
}
