import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.88)', 'scaleY(1.06)', 'scaleY(1)'] },
      duration: 0.6,
    },
  ],
}
