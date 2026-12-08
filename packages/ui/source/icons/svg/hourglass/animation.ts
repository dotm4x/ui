import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 3],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(180deg)'] },
      duration: 1,
    },
  ],
}
