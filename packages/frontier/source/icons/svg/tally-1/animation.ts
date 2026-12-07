import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      duration: 0.45,
    },
  ],
}
