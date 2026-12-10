import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import type { TokenKind } from './token-list.tsx'
import type { TokenGroup } from './token-reference.tsx'
import { readTokens } from './tokens.ts'

interface Group {
  title: string
  note: string
  file: string
  kind: TokenKind
  /** Keeps only some of the variables of the file. */
  only?: ((name: string) => boolean) | undefined
}

const isRole = (name: string) => name.startsWith('--m4x-color-')

const groups: readonly Group[] = [
  {
    title: 'Color roles',
    note: 'What components paint with, in light and dark. A theme sets every one of them.',
    file: 'colors.css',
    kind: 'role',
    only: isRole,
  },
  {
    title: 'Palette',
    note: 'The raw colors the roles of the default theme point to.',
    file: 'colors.css',
    kind: 'color',
    only: (name) => !isRole(name),
  },
  {
    title: 'Typeface',
    note: 'Families, sizes, weights, and line heights.',
    file: 'typeface.css',
    kind: 'type',
  },
  {
    title: 'Radii',
    note: 'The steps of the corners, smallest first.',
    file: 'radii.css',
    kind: 'radius',
  },
  { title: 'Spacing', note: 'The scale of gaps and padding.', file: 'spacing.css', kind: 'space' },
  { title: 'Layout', note: 'The widths a page stops at.', file: 'layout.css', kind: 'size' },
  {
    title: 'Controls and icons',
    note: 'Heights of controls and sizes of icons.',
    file: 'controls.css',
    kind: 'size',
  },
  { title: 'Borders', note: 'Widths of lines.', file: 'borders.css', kind: 'border' },
  {
    title: 'Focus',
    note: 'The ring that shows where the keyboard is.',
    file: 'focus.css',
    kind: 'focus',
  },
  { title: 'Shadows', note: 'Elevation.', file: 'shadows.css', kind: 'shadow' },
  { title: 'Blur', note: 'What lies behind overlays.', file: 'blur.css', kind: 'blur' },
  {
    title: 'Motion',
    note: 'Durations and easings. Point at a row to see it move.',
    file: 'motion.css',
    kind: 'motion',
  },
  { title: 'Layers', note: 'What stacks above what.', file: 'layers.css', kind: 'layer' },
]

const tokensFolder = ['..', '..', 'packages', 'ui', 'source', 'styles', 'tokens']

/** Every variable of the styles, read from the package as the site is built. */
export async function readTokenGroups(): Promise<TokenGroup[]> {
  return Promise.all(
    groups.map(async ({ title, note, kind, file, only }) => {
      const css = await readFile(join(process.cwd(), ...tokensFolder, file), 'utf8')

      return {
        title,
        note,
        kind,
        tokens: readTokens(css).filter(({ name }) => only?.(name) ?? true),
      }
    }),
  )
}
