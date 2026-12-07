import type { ReactElement } from 'react'

import { ChevronDown } from '../../../icons/index.js'
import { MenuItem } from '../../../internal/primitives/menu/menu.js'
import { DropdownMenu } from '../../dropdown-menu/dropdown-menu.js'
import type { BreadcrumbDropdownItemProps, BreadcrumbDropdownProps } from '../types.js'

export function BreadcrumbDropdownItem({
  href,
  children,
}: BreadcrumbDropdownItemProps): ReactElement {
  return (
    <MenuItem render={<a href={href} />} className="frontier-breadcrumb__menu-link">
      {children}
    </MenuItem>
  )
}

export function BreadcrumbDropdown({ label, children }: BreadcrumbDropdownProps): ReactElement {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <button type="button" className="frontier-breadcrumb__trigger" data-icon-press="">
          {label}
          <ChevronDown aria-hidden="true" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start">{children}</DropdownMenu.Content>
    </DropdownMenu>
  )
}
