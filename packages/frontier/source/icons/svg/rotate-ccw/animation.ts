import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The arrow runs a full turn back.
  animation: [{ keyframes: { transform: ['rotate(0deg)', 'rotate(-360deg)'] } }],
}
