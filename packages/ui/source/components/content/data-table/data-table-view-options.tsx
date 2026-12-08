import type { RowData } from '@tanstack/react-table'
import type { ReactElement } from 'react'

import { Settings } from '../../../icons/index.js'
import { Button } from '../../actions/button/button.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { DropdownMenu } from '../../overlays/dropdown-menu/dropdown-menu.js'

import { messages } from './messages.js'
import type { DataTableViewOptionsProps } from './types.js'

/** Menu that toggles the visibility of hideable columns. */
export function DataTableViewOptions<TData extends RowData>({
  table,
  label: labelProp,
  className,
}: DataTableViewOptionsProps<TData>): ReactElement | null {
  const text = useMessages(messages)
  const label = labelProp ?? text.view

  const columns = table.getAllColumns().filter((column) => column.getCanHide())

  if (columns.length === 0) {
    return null
  }

  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <Button className={className} size="small" type="button" variant="outline">
          <Settings aria-hidden="true" />
          {label}
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end">
        <DropdownMenu.Group>
          <DropdownMenu.GroupLabel>Toggle columns</DropdownMenu.GroupLabel>
          <DropdownMenu.Separator />
          {columns.map((column) => (
            <DropdownMenu.CheckboxItem
              checked={column.getIsVisible()}
              key={column.id}
              onCheckedChange={(checked) => {
                column.toggleVisibility(checked)
              }}
            >
              {column.id.charAt(0).toUpperCase() + column.id.slice(1)}
            </DropdownMenu.CheckboxItem>
          ))}
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}
