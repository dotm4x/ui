import type { ReactElement, ReactNode } from 'react'

import { ChevronDown } from '../../../icons/index.js'
import { MenuItem } from '../../../internal/primitives/menu/menu.js'
import { DropdownMenu } from '../../dropdown-menu/dropdown-menu.js'
import type { BreadcrumbDropdownProps } from '../types.js'

export function BreadcrumbMenuLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}): ReactElement {
  return (
    <MenuItem render={<a href={href} />} className="frontier-breadcrumb__menu-link">
      {children}
    </MenuItem>
  )
}

export function BreadcrumbDropdown({ label, items }: BreadcrumbDropdownProps): ReactElement {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <button type="button" className="frontier-breadcrumb__trigger">
          {label}
          <ChevronDown aria-hidden="true" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start">
        {items.map((item) => (
          <BreadcrumbMenuLink key={item.href} href={item.href}>
            {item.label}
          </BreadcrumbMenuLink>
        ))}
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}
