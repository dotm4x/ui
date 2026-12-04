/** A block of a thumbnail on a 12 by 8 grid: column, row, width, height, and what paints it. */
export type TBlock = readonly [number, number, number, number, ('accent' | 'soft')?]

export const views = [
  {
    value: 'cards',
    label: 'Cards',
    about: 'Charts, calendar, and forms',
    blocks: [
      [1, 1, 6, 4, 'soft'],
      [7, 1, 6, 4, 'soft'],
      [1, 5, 4, 4, 'soft'],
      [5, 5, 4, 4, 'accent'],
      [9, 5, 4, 4, 'soft'],
    ],
  },
  {
    value: 'dashboard',
    label: 'Dashboard',
    about: 'Figures, a chart, and a table',
    blocks: [
      [1, 1, 3, 8, 'soft'],
      [4, 1, 3, 2],
      [7, 1, 3, 2],
      [10, 1, 3, 2],
      [4, 3, 9, 3, 'accent'],
      [4, 6, 9, 3, 'soft'],
    ],
  },
  {
    value: 'pricing',
    label: 'Pricing',
    about: 'Four plans side by side',
    blocks: [
      [1, 1, 4, 1],
      [1, 3, 3, 6, 'soft'],
      [4, 3, 3, 6, 'soft'],
      [7, 3, 3, 6, 'accent'],
      [10, 3, 3, 6, 'soft'],
    ],
  },
  {
    value: 'projects',
    label: 'Projects',
    about: 'Usage, alerts, and projects',
    blocks: [
      [1, 1, 3, 8, 'soft'],
      [4, 1, 9, 1],
      [4, 3, 4, 3, 'accent'],
      [4, 6, 4, 3, 'soft'],
      [8, 3, 5, 2, 'soft'],
      [8, 5, 5, 2, 'soft'],
      [8, 7, 5, 2, 'soft'],
    ],
  },
  {
    value: 'store',
    label: 'Store',
    about: 'A shop front with products',
    blocks: [
      [1, 1, 12, 1, 'accent'],
      [1, 2, 12, 3, 'soft'],
      [1, 5, 4, 3, 'soft'],
      [5, 5, 4, 3, 'soft'],
      [9, 5, 4, 3, 'soft'],
      [1, 8, 3, 1],
    ],
  },
  {
    value: 'auth',
    label: 'Sign in',
    about: 'A split sign in page',
    blocks: [
      [1, 1, 6, 8, 'accent'],
      [8, 2, 4, 1],
      [8, 4, 4, 1, 'soft'],
      [8, 5, 4, 1, 'soft'],
      [8, 7, 4, 1],
    ],
  },
  {
    value: 'settings',
    label: 'Settings',
    about: 'Profile and notifications',
    blocks: [
      [1, 1, 3, 8, 'soft'],
      [4, 1, 9, 3, 'soft'],
      [4, 4, 9, 3, 'soft'],
      [4, 7, 9, 2],
      [4, 7, 3, 1, 'accent'],
    ],
  },
  {
    value: 'typography',
    label: 'Typography',
    about: 'A documentation article',
    blocks: [
      [1, 1, 5, 2],
      [1, 3, 8, 1, 'soft'],
      [1, 4, 7, 1, 'soft'],
      [1, 6, 8, 3, 'soft'],
      [10, 1, 3, 1],
      [10, 2, 3, 1, 'accent'],
    ],
  },
  {
    value: 'colors',
    label: 'Colors',
    about: 'The palette and its pairs',
    blocks: [
      [1, 1, 3, 4, 'accent'],
      [4, 1, 3, 4, 'soft'],
      [7, 1, 3, 4],
      [10, 1, 3, 4, 'accent'],
      [1, 5, 6, 4, 'soft'],
      [7, 5, 6, 4],
    ],
  },
] as const satisfies readonly {
  value: string
  label: string
  about: string
  blocks: readonly TBlock[]
}[]

export type TView = (typeof views)[number]['value']
