import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import type { ReactElement } from 'react'

import { type Contributor, ContributorList } from './contributor-list.tsx'

/** The people who have contributed, read from the file the release writes. */
export async function Contributors(): Promise<ReactElement> {
  const file = join(process.cwd(), 'documentation', 'contributors.json')
  const people = JSON.parse(await readFile(file, 'utf8')) as Contributor[]

  return <ContributorList people={people} />
}
