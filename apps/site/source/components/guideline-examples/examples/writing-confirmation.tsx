import { Callout, Check } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import type { ExampleProps } from '../types.ts'

export default function WritingConfirmation({ side }: ExampleProps): ReactElement {
  return (
    <Callout variant="success">
      <Callout.Icon>
        <Check />
      </Callout.Icon>
      <Callout.Content>
        <Callout.Title>
          {side === 'do' ? 'Changes saved.' : 'Awesome! Your changes were saved successfully!'}
        </Callout.Title>
      </Callout.Content>
    </Callout>
  )
}
