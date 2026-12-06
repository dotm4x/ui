import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The arc turns and the head follows.
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-50deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      duration: 0.65,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-70deg)', 'rotate(12deg)', 'rotate(0deg)'] },
      delay: 0.08,
      duration: 0.65,
    },
  ],
}
