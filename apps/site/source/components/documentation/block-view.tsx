import { Paragraph } from '@dotm4x/ui'
import { type CSSProperties, lazy, type ReactElement, Suspense, useMemo } from 'react'

import { loadDemo } from '#/documentation/demo-modules.ts'

/** A block alone on the page, at the height of the window. */
export function BlockView({ name }: { name: string }): ReactElement {
  const Block = useMemo(() => lazy(() => loadDemo(`blocks/${name}`, 'default.tsx')), [name])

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
      <Suspense fallback={<Paragraph role="status">Loading block…</Paragraph>}>
        <Block />
      </Suspense>
    </main>
  )
}
