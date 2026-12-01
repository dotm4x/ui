import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The loop goes half a turn around.
  animation: [{ keyframes: { transform: ['rotate(0deg)', 'rotate(180deg)'] } }],
}
