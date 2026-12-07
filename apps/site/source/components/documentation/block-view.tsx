'use client'

import { type CSSProperties, lazy, type ReactElement, Suspense, useMemo } from 'react'

/** A block alone on the page, at the height of the window. */
export function BlockView({ name }: { name: string }): ReactElement {
  const Block = useMemo(
    () => lazy(() => import(`../../../documentation/content/blocks/${name}/demos/default.tsx`)),
    [name],
  )

  return (
    <main
      style={
        {
          '--block-height': '100dvh',
          '--block-border': 'none',
          '--block-radius': '0',
        } as CSSProperties
      }
    >
      <Suspense fallback={<p role="status">Loading block…</p>}>
        <Block />
      </Suspense>
    </main>
  )
}
