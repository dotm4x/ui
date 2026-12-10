import type { ReactElement } from 'react'

import { DemoView } from './demo-view.tsx'
import { usePageData } from './page-data.tsx'

/** A live example with its source. `name` is the camelCase name of a file in `demos`. */
export function Demo({ name }: { name: string }): ReactElement {
  const demo = usePageData().demos[name]

  if (!demo) {
    throw new Error(`The page has no demo "${name}".`)
  }

  return <DemoView {...demo} name={name} />
}
