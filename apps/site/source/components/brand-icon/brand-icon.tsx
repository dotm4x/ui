import type { ReactElement } from 'react'
import type { SimpleIcon } from 'simple-icons'

/** The logo of a brand, as its own filled shape. The control around it carries the name. */
export function BrandIcon({ brand }: { brand: SimpleIcon }): ReactElement {
  return (
    <svg aria-hidden="true" fill="currentColor" height="20" viewBox="0 0 24 24" width="20">
      <path d={brand.path} />
    </svg>
  )
}
