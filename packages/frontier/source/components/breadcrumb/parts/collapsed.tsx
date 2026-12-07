import type { ReactElement, ReactNode } from 'react'

import { Ellipsis } from '../../../icons/index.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { DropdownMenu } from '../../dropdown-menu/dropdown-menu.js'
import { renderHiddenEntry } from '../helpers/slots.js'
import { messages } from '../messages.js'

export function BreadcrumbCollapsed({ entries }: { entries: ReactNode[] }): ReactElement {
  const text = useMessages(messages)

  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <button type="button" className="frontier-breadcrumb__trigger" aria-label={text.showHidden}>
          <Ellipsis aria-hidden="true" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start">{entries.map(renderHiddenEntry)}</DropdownMenu.Content>
    </DropdownMenu>
  )
}
