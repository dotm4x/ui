import type { ReactElement } from 'react'

import './wordmark.css'

/**
 * The name written out: the author in the mono face of code, then the slash and `ui` stepping back.
 * The square before it is the mark of the guide lines, which stands for the "dot".
 */
export function Wordmark(): ReactElement {
  return (
    <span className="wordmark">
      <span className="wordmark__dot" />
      m4x
      <span className="wordmark__slash">/</span>
      <span className="wordmark__ui">ui</span>
    </span>
  )
}
