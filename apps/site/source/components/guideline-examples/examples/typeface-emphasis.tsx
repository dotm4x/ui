import { Paragraph } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import type { ExampleProps } from '../types.ts'

export default function TypefaceEmphasis({ side }: ExampleProps): ReactElement {
  return (
    <Paragraph style={{ margin: 0 }}>
      Delete only the{' '}
      {side === 'do' ? (
        <strong>selected</strong>
      ) : (
        <span style={{ textDecoration: 'underline', textTransform: 'uppercase' }}>selected</span>
      )}{' '}
      files.
    </Paragraph>
  )
}
