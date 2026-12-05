/**
 * The colors of a character. They are its identity, so they are fixed on purpose: no theme and no
 * mode changes them, and they use no token.
 */
export interface TColors {
  /** `#rrggbb` of the body. */
  body: string
  /** `#rrggbb` of the eyes, readable on the body. */
  eyes: string
}

// Every pair keeps the eyes at 4.5:1 or more on the body, which a test checks.
export const characterPalette: readonly TColors[] = [
  { body: '#ffb3ba', eyes: '#3b0d14' },
  { body: '#ffd3a8', eyes: '#3d1f05' },
  { body: '#ffe58a', eyes: '#3a2e00' },
  { body: '#c8ef9b', eyes: '#16300a' },
  { body: '#9ee8c8', eyes: '#06301f' },
  { body: '#9fdcf5', eyes: '#06283a' },
  { body: '#b7c6ff', eyes: '#111a45' },
  { body: '#d9c2ff', eyes: '#27124a' },
  { body: '#f9bdea', eyes: '#3d0b33' },
  { body: '#e8836b', eyes: '#2a0a03' },
  { body: '#f2a93b', eyes: '#2b1800' },
  { body: '#4fb286', eyes: '#04190f' },
  { body: '#5a9bd8', eyes: '#04121f' },
  { body: '#b4232f', eyes: '#fff4f4' },
  { body: '#1f6f5c', eyes: '#effcf7' },
  { body: '#2c4fa3', eyes: '#f2f5ff' },
  { body: '#6a3ab2', eyes: '#f8f3ff' },
  { body: '#9c2f6e', eyes: '#fff2fa' },
  { body: '#7a4a21', eyes: '#fff6ec' },
  { body: '#e9e4da', eyes: '#2a251c' },
]
