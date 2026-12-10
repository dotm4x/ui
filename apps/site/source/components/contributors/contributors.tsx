import type { ReactElement } from 'react'

import people from '../../../documentation/contributors.json'

import { ContributorList } from './contributor-list.tsx'

/** The people who have contributed, from the file the release writes. */
export function Contributors(): ReactElement {
  return <ContributorList people={people} />
}
