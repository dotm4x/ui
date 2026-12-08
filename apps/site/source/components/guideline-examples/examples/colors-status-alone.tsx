import { CircleX, FileText } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import type { ExampleProps } from '../types.ts'

const danger = 'var(--m4x-color-danger)'
const row = { alignItems: 'center', display: 'flex', gap: 8 } as const

export default function ColorsStatusAlone({ side }: ExampleProps): ReactElement {
  return side === 'do' ? (
    <div style={row}>
      <FileText aria-hidden="true" size={18} />
      <span>report.pdf</span>
      <CircleX aria-hidden="true" size={18} style={{ color: danger }} />
      <span style={{ color: danger }}>Upload failed</span>
    </div>
  ) : (
    <div style={row}>
      <span style={{ color: danger }}>report.pdf</span>
    </div>
  )
}
