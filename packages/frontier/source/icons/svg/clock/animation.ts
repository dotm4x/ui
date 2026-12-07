import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The hands run a full turn.
  animation: [{ parts: [1], keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] } }],
}
