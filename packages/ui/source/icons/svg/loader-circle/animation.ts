import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The arc turns.
  animation: [{ keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] }, ease: 'linear' }],
  loop: true,
}
