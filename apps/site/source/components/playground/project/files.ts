/** The three things a project is made of, each a file of its own. */
export const kinds = ['theme', 'code', 'styles'] as const

export type Kind = (typeof kinds)[number]

export const names: { [kind in Kind]: string } = {
  theme: 'Theme',
  code: 'Code',
  styles: 'Styles',
}

/** What each is saved as, when it leaves the playground. */
export const files = { code: 'App.tsx', styles: 'styles.css' } as const
