import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The arrow pushes forward and its tail follows.
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-30deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      duration: 0.7,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-30deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      duration: 0.7,
    },
  ],
}
