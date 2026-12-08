import type { ReactElement } from 'react'

import type { ExampleProps } from '../types.ts'

export default function ShapeNestedRadius({ side }: ExampleProps): ReactElement {
  return (
    <div
      style={{
        background: 'var(--m4x-color-surface-raised)',
        border: '1px solid var(--m4x-color-border)',
        borderRadius: 'var(--m4x-radius-xl)',
        height: 130,
        padding: 20,
        width: 180,
      }}
    >
      <div
        style={{
          background: 'color-mix(in srgb, var(--m4x-color-primary) 30%, transparent)',
          borderRadius:
            side === 'do' ? 'calc(var(--m4x-radius-xl) - 20px)' : 'var(--m4x-radius-xl)',
          height: '100%',
        }}
      />
    </div>
  )
}
