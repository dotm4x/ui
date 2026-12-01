import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The items are ticked one after the other.
  animation: [
    {
      parts: [2],
      keyframes: { transform: ['scale(1)', 'scale(1.45)', 'scale(1)'] },
      duration: 0.55,
      origin: '5.5px 7px',
    },
    {
      parts: [3],
      keyframes: { transform: ['scale(1)', 'scale(1.45)', 'scale(1)'] },
      duration: 0.55,
      delay: 0.3,
      origin: '5.5px 17px',
    },
  ],
}
