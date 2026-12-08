import type { ReactElement } from 'react'

import type { BreadcrumbItemProps } from '../types.js'

export function BreadcrumbItem({ href, current, children }: BreadcrumbItemProps): ReactElement {
  if (current) {
    return (
      <span className="m4x-breadcrumb__current" aria-current="page">
        {children}
      </span>
    )
  }

  if (href === undefined) {
    return <span className="m4x-breadcrumb__text">{children}</span>
  }

  return (
    <a className="m4x-breadcrumb__link" href={href}>
      {children}
    </a>
  )
}
