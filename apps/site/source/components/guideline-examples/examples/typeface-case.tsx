import { Button } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import type { ExampleProps } from '../types.ts'

export default function TypefaceCase({ side }: ExampleProps): ReactElement {
  return side === 'do' ? (
    <Button>Save changes</Button>
  ) : (
    <Button style={{ textTransform: 'uppercase' }}>Save changes</Button>
  )
}
