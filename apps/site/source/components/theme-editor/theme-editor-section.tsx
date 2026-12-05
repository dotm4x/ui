import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import type { ReactElement } from 'react'

import { readTokens } from '#/components/token-reference/tokens.ts'

import { ThemeEditor } from './theme-editor.tsx'

const files = [
  'colors',
  'radii',
  'borders',
  'focus',
  'typeface',
  'shadows',
  'blur',
  'spacing',
  'controls',
  'motion',
]

const folder = ['..', '..', 'packages', 'frontier', 'source', 'styles', 'tokens']

/** The editor with every variable it can change, read from the package as the site is built. */
export async function ThemeEditorSection(): Promise<ReactElement> {
  const sheets = await Promise.all(
    files.map((file) => readFile(join(process.cwd(), ...folder, `${file}.css`), 'utf8')),
  )
  // The raw palette is not a role: a theme sets what components paint with.
  const tokens = readTokens(sheets.join('\n')).filter(
    ({ name }) => !/^--frontier-(?:gray|white|black)/.test(name),
  )

  return <ThemeEditor tokens={tokens} />
}
