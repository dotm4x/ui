import type { ReactElement } from 'react'

import type { ExampleProps } from '../types.ts'

export default function ColorsStatusContrast({ side }: ExampleProps): ReactElement {
  return (
    <strong
      style={{
        color:
          side === 'do'
            ? 'var(--m4x-color-danger)'
            : 'color-mix(in srgb, var(--m4x-color-danger) 40%, var(--m4x-color-surface-sunken))',
        fontSize: '1.125rem',
      }}
    >
      Payment failed
    </strong>
  )
}
