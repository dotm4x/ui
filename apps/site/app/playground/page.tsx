import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { Playground } from '#/components/playground/playground.tsx'
import { readScreens } from '#/components/playground/screen-sources.ts'
import { SiteHeader } from '#/components/site-header/index.ts'
import { readTokens } from '#/components/token-reference/tokens.ts'

export const metadata: Metadata = {
  title: 'Playground',
  description: 'Write with dotm4x/ui, make a theme, see it on any screen, and share it.',
}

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

const folder = ['..', '..', 'packages', 'ui', 'source', 'styles', 'tokens']

/** The playground, with every variable a theme can change, read as the site is built. */
export default async function Page(): Promise<ReactElement> {
  const sheets = await Promise.all(
    files.map((file) => readFile(join(process.cwd(), ...folder, `${file}.css`), 'utf8')),
  )
  // The raw palette is not a role: a theme sets what components paint with.
  const tokens = readTokens(sheets.join('\n')).filter(
    ({ name }) => !/^--m4x-(?:gray|white|black)/.test(name),
  )

  return (
    <>
      <SiteHeader />
      <main aria-label="Playground">
        <Playground screens={await readScreens()} tokens={tokens} />
      </main>
    </>
  )
}
