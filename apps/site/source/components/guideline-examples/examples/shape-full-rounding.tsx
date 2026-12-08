import { Avatar, Badge, Switch } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import type { ExampleProps } from '../types.ts'

export default function ShapeFullRounding({ side }: ExampleProps): ReactElement {
  return side === 'do' ? (
    <>
      <Badge>New</Badge>
      <Avatar>
        <Avatar.Fallback>AM</Avatar.Fallback>
      </Avatar>
      <Switch label="Airplane mode" />
    </>
  ) : (
    <div
      style={{
        background: 'var(--m4x-color-surface-raised)',
        border: '1px solid var(--m4x-color-border)',
        borderRadius: 'var(--m4x-radius-full)',
        display: 'grid',
        gap: 12,
        padding: '28px 36px',
        width: '100%',
      }}
    >
      <strong>Account details</strong>
      <div
        style={{
          border: '1px solid var(--m4x-color-border-strong)',
          borderRadius: 'var(--m4x-radius-full)',
          color: 'var(--m4x-color-text-muted)',
          padding: '8px 16px',
        }}
      >
        Name
      </div>
    </div>
  )
}
