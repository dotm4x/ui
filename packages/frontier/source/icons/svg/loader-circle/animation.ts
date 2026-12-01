import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The arc turns.
  animation: [{ keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] }, ease: 'linear' }],
  loop: true,
}
