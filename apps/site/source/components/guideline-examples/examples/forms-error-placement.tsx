import { Callout, CircleX, Field, Paragraph } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import type { ExampleProps } from '../types.ts'

export default function FormsErrorPlacement({ side }: ExampleProps): ReactElement {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%' }}>
      <Callout variant="danger">
        <Callout.Icon>
          <CircleX />
        </Callout.Icon>
        <Callout.Content>
          <Callout.Title>
            {side === 'do' ? 'There is 1 error in this form' : 'Invalid input'}
          </Callout.Title>
          {side === 'do' ? (
            <Paragraph>Email address: enter a valid email address.</Paragraph>
          ) : null}
        </Callout.Content>
      </Callout>
      <Field invalid={side === 'do'}>
        <Field.Label>Email address</Field.Label>
        <Field.Box>
          <Field.Control defaultValue="not-an-email" />
        </Field.Box>
        {side === 'do' ? <Field.Error match>Enter a valid email address.</Field.Error> : null}
      </Field>
    </div>
  )
}
