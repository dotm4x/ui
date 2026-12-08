import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 3px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(6deg)', 'rotate(-6deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
  ],
}
